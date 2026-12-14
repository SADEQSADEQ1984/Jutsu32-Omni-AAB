package com.jutsu32.omni;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowManager;
import android.webkit.*;
import android.Manifest;
import java.io.File;


public class MainActivity extends Activity {
    private ValueCallback<Uri[]> fileCallback;
    private static boolean shieldLoaded = false;
    private Object localLlm = null;
    private boolean llmReady = false;

    static {
        try {
            System.loadLibrary("jutsu32");
            shieldLoaded = true;
        } catch (Throwable t) {
            shieldLoaded = false;
        }
    }

    private void initSovereignLocalModel() {
        new Thread(() -> {
            try {
                File f = new File(getFilesDir(), "nawa_sovereign_model.bin");
                if (f.exists() && f.length() > 1024) {
                    Class<?> oc = Class.forName("com.google.mediapipe.tasks.genai.llminference.LlmInferenceOptions");
                    Object b = oc.getMethod("builder").invoke(null);
                    b.getClass().getMethod("setModelPath", String.class).invoke(b, f.getAbsolutePath());
                    b.getClass().getMethod("setMaxTokens", int.class).invoke(b, 512);
                    b.getClass().getMethod("setTemperature", float.class).invoke(b, 0.4f);
                    Object opt = b.getClass().getMethod("build").invoke(b);
                    Class<?> lc = Class.forName("com.google.mediapipe.tasks.genai.llminference.LlmInference");
                    localLlm = lc.getMethod("createFromOptions", android.content.Context.class, oc).invoke(null, this, opt);
                    llmReady = true;
                }
            } catch (Throwable t) { llmReady = false; }
        }).start();
    }

    public class JutsuSecurityBridge {
        @JavascriptInterface
        public boolean isShieldActive() {
            return shieldLoaded;
        }

        @JavascriptInterface
        public String getKernelSignature() {
            return shieldLoaded ? "JUTSU32_PQC_MLKEM_SHIELD_ACTIVE" : "SHIELD_FALLBACK";
        }

        @JavascriptInterface
        public boolean isLocalModelLoaded() {
            return llmReady && localLlm != null;
        }

        @JavascriptInterface
        public String getModelStoragePath() {
            return new File(getFilesDir(), "nawa_sovereign_model.bin").getAbsolutePath();
        }

        @JavascriptInterface
        public String inferLocal(String prompt) {
            if (!llmReady || localLlm == null) {
                return "";
            }
            try {
                return localLlm.generateResponse(prompt);
            } catch (Throwable t) {
                return "";
            }
        }
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        getWindow().setFlags(WindowManager.LayoutParams.FLAG_SECURE, WindowManager.LayoutParams.FLAG_SECURE);

        if (Build.VERSION.SDK_INT >= 23) {
            requestPermissions(new String[]{
                Manifest.permission.RECORD_AUDIO,
                Manifest.permission.ACCESS_FINE_LOCATION,
                Manifest.permission.ACCESS_COARSE_LOCATION
            }, 101);
        }

        initSovereignLocalModel();

        WebView wv = new WebView(this);
        WebSettings s = wv.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setGeolocationEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowFileAccessFromFileURLs(false);
        s.setAllowUniversalAccessFromFileURLs(false);
        s.setMediaPlaybackRequiresUserGesture(false);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            s.setSafeBrowsingEnabled(true);
        }

        wv.addJavascriptInterface(new JutsuSecurityBridge(), "JutsuShield");

        wv.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(PermissionRequest request) {
                request.grant(request.getResources());
            }
            @Override
            public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
                callback.invoke(origin, true, false);
            }
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> cb, FileChooserParams params) {
                fileCallback = cb;
                startActivityForResult(params.createIntent(), 202);
                return true;
            }
        });

        setContentView(wv);
        wv.loadUrl("file:///android_asset/index.html");
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        if (req == 202 && fileCallback != null) {
            fileCallback.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(res, data));
            fileCallback = null;
        }
    }
}

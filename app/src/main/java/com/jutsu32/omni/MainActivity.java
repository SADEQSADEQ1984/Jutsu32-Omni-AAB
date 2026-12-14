package com.jutsu32.omni;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.webkit.*;
import java.io.File;

public class MainActivity extends Activity {
    private ValueCallback<Uri[]> fileCallback;
    private static boolean shieldLoaded = false;
    private Object localLlm = null;
    private boolean llmReady = false;

    static {
        try { System.loadLibrary("jutsu32"); shieldLoaded = true; }
        catch (Throwable t) { shieldLoaded = false; }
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

    private class JutsuSecurityBridge {
        @JavascriptInterface
        @JavascriptInterface
        public String generateOfflineReply(String prompt) {
            if (!llmReady || localLlm == null) return "";
            try {
                Object res = localLlm.getClass().getMethod("generateResponse", String.class).invoke(localLlm, prompt);
                return res != null ? res.toString() : "";
            } catch (Throwable t) { return ""; }
        }
        public String getStatus() {
            return "{\"shield\":" + shieldLoaded + ",\"localLlm\":" + llmReady + "}";
        }
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        initSovereignLocalModel();
        WebView wv = new WebView(this);
        WebSettings s = wv.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        }
        wv.addJavascriptInterface(new JutsuSecurityBridge(), "JutsuShield");
        wv.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                fileCallback = cb;
                startActivityForResult(p.createIntent(), 202);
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

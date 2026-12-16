package com.jutsu32.omni;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.*;
import android.widget.TextView;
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
        @JavascriptInterface public boolean isShieldActive() { return shieldLoaded; }
        @JavascriptInterface public boolean isLocalModelLoaded() { return llmReady; }
        @JavascriptInterface public String generateOfflineReply(String p) {
            if (!llmReady || localLlm == null) return "";
            try { Object r = localLlm.getClass().getMethod("generateResponse", String.class).invoke(localLlm, p); return r != null ? r.toString() : ""; }
            catch (Throwable t) { return ""; }
        }
                @JavascriptInterface public String saveImageToGallery(String dataUrl) {
            try {
                String b64 = dataUrl.contains(",") ? dataUrl.split(",")[1] : dataUrl;
                byte[] bytes = android.util.Base64.decode(b64, android.util.Base64.DEFAULT);
                String name = "AI_Image_" + System.currentTimeMillis() + ".png";
                if (android.os.Build.VERSION.SDK_INT >= 29) {
                    android.content.ContentValues v = new android.content.ContentValues();
                    v.put(android.provider.MediaStore.Images.Media.DISPLAY_NAME, name);
                    v.put(android.provider.MediaStore.Images.Media.MIME_TYPE, "image/png");
                    v.put(android.provider.MediaStore.Images.Media.RELATIVE_PATH, android.os.Environment.DIRECTORY_PICTURES);
                    android.net.Uri uri = getContentResolver().insert(android.provider.MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
                    try (java.io.OutputStream out = getContentResolver().openOutputStream(uri)) { out.write(bytes); }
                } else {
                    java.io.File dir = android.os.Environment.getExternalStoragePublicDirectory(android.os.Environment.DIRECTORY_PICTURES);
                    dir.mkdirs();
                    try (java.io.FileOutputStream fos = new java.io.FileOutputStream(new java.io.File(dir, name))) { fos.write(bytes); }
                }
                runOnUiThread(() -> android.widget.Toast.makeText(MainActivity.this, "تم حفظ الصورة في الاستوديو", android.widget.Toast.LENGTH_SHORT).show());
                return "OK";
            } catch (Throwable t) { return "ERR: " + t.getMessage(); }
        }
        @JavascriptInterface public String getStatus() {
            return "{\"shield\":" + shieldLoaded + ",\"localLlm\":" + llmReady + "}";
        }
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        try {
            initSovereignLocalModel();
            WebView wv = new WebView(this);
            wv.setFitsSystemWindows(true);
            wv.setFocusable(true);
            wv.setFocusableInTouchMode(true);
            wv.requestFocus();
            WebSettings s = wv.getSettings();
            s.setJavaScriptEnabled(true);
            s.setDomStorageEnabled(true);
            s.setAllowFileAccess(true);
            wv.addJavascriptInterface(new JutsuSecurityBridge(), "JutsuShield");
            if (android.os.Build.VERSION.SDK_INT >= 23 && checkSelfPermission(android.Manifest.permission.RECORD_AUDIO) != android.content.pm.PackageManager.PERMISSION_GRANTED) {
                requestPermissions(new String[]{android.Manifest.permission.RECORD_AUDIO}, 101);
            }
            wv.setWebViewClient(new WebViewClient() {
                @Override
                public boolean shouldOverrideUrlLoading(WebView view, android.webkit.WebResourceRequest request) {
                    String u = request.getUrl().toString();
                    if (u.startsWith("file:///index.html")) {
                        view.loadUrl(u.replace("file:///index.html", "file:///android_asset/index.html"));
                        return true;
                    }
                    return false;
                }
            });
            wv.setWebChromeClient(new WebChromeClient() {
                @Override
                public void onPermissionRequest(final android.webkit.PermissionRequest request) {
                    runOnUiThread(() -> request.grant(request.getResources()));
                }
                @Override
                public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                    fileCallback = cb;
                    startActivityForResult(p.createIntent(), 202);
                    return true;
                }
            });
            setContentView(wv);
            wv.loadUrl("file:///android_asset/index.html");
        } catch (Throwable e) {
            TextView tv = new TextView(this);
            tv.setText("Boot Error: " + e.toString());
            setContentView(tv);
        }
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        if (req == 202 && fileCallback != null) {
            fileCallback.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(res, data));
            fileCallback = null;
        }
    }
}

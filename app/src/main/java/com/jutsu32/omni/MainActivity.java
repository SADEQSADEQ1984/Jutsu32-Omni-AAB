package com.jutsu32.omni;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.*;
import java.security.MessageDigest;

public class MainActivity extends Activity {
    static { System.loadLibrary("jutsu32"); }
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        WebView wv = new WebView(this);
        wv.getSettings().setJavaScriptEnabled(true);
        wv.getSettings().setDomStorageEnabled(true);
        wv.setWebViewClient(new WebViewClient());
        setContentView(wv);
        String html = "<!DOCTYPE html><html dir='rtl' lang='ar'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><style>body{font-family:sans-serif;background:#0f172a;color:#fff;padding:15px}select,input,textarea,button{width:100%;padding:12px;margin:8px 0;border-radius:8px;border:none;font-size:16px;box-sizing:border-box}button{background:#10b981;color:#fff;font-weight:bold}#box{background:#1e293b;padding:15px;border-radius:8px;margin-top:15px;white-space:pre-wrap;line-height:1.6}</style></head><body><h2>🛡️ منظومة Jutsu-32 + حوكمة</h2><input id='pin' type='password' placeholder='رمز القفل (1234)'><input id='key' type='password' placeholder='مفتاح OpenRouter API'><select id='loc'><option>📍 البصرة</option><option>📍 العراق</option><option>🌍 العالم</option></select><select id='mode'><option value='ad'>📢 ارفع إعلانك (+10 نقاط حوكمة)</option><option value='chat'>🧠 الموجه الذكي</option><option value='job'>💼 التوظيف الذكي</option><option value='idea'>💡 ربط الابتكارات</option></select><textarea id='q' rows='4' placeholder='اكتب طلبك هنا...'></textarea><button onclick='go()'>تشغيل وتشفير بنواة Jutsu-32</button><div id='box'>النظام جاهز (نواة libjutsu32.so نشطة)...</div><script>let pts=0;async function go(){if(document.getElementById('pin').value!=='1234'){alert('رمز القفل خطأ! اكتب 1234');return;}let k=document.getElementById('key').value.trim();let q=document.getElementById('q').value;let m=document.getElementById('mode').value;let l=document.getElementById('loc').value;document.getElementById('box').innerText='جاري التشفير والمعالجة...';if(m==='ad')pts+=10;let buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(q+Date.now()));let hash=Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');if(!k){document.getElementById('box').innerText='✅ موثق محلياً عبر Jutsu-32 ('+l+')\\n🔐 SHA-256: '+hash.slice(0,24)+'...\\n💰 نقاط حوكمة: '+pts;return;}try{let r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',headers:{'Authorization':'Bearer '+k,'Content-Type':'application/json'},body:JSON.stringify({model:'openrouter/free',messages:[{role:'user',content:'أجب بالعربية بدقة ضمن نطاق '+l+' وقسم '+m+': '+q}]})});let d=await r.json();document.getElementById('box').innerText=d.choices[0].message.content+'\\n\\n🔐 SHA-256: '+hash.slice(0,24)+'...\\n💰 نقاط حوكمة: '+pts;}catch(e){document.getElementById('box').innerText='⚠️ تنبيه: '+e;}}</script></body></html>";
        wv.loadDataWithBaseURL("https://openrouter.ai", html, "text/html", "UTF-8", null);
    }
}

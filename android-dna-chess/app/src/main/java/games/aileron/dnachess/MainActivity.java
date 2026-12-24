package games.aileron.dnachess;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.WindowInsets;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

/** DNA Chess — thin WebView shell around the live PWA.
 *  The board (and its offline support, via service worker) lives at
 *  aileron.games, so every fix shipped to the site reaches this app instantly. */
public class MainActivity extends Activity {
  private static final String HOME = "https://aileron.games/dna-chess.html?source=apk";
  private WebView web;

  @Override protected void onCreate(Bundle state) {
    super.onCreate(state);
    web = new WebView(this);
    web.setBackgroundColor(Color.parseColor("#a9e4fb"));
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    web.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, String url) {
        Uri u = Uri.parse(url);
        String h = u.getHost();
        if ("aileron.games".equals(h) || (h != null && h.endsWith(".aileron.games"))) return false;
        startActivity(new Intent(Intent.ACTION_VIEW, u)); // external links open the real browser
        return true;
      }
    });
    // Android 15 and later draw the app behind the system bars, so keep the game clear of them.
    FrameLayout root = new FrameLayout(this);
    root.setBackgroundColor(Color.parseColor("#a9e4fb"));
    root.addView(web);
    if (Build.VERSION.SDK_INT >= 30) {
      root.setOnApplyWindowInsetsListener((v, in) -> {
        android.graphics.Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
        v.setPadding(i.left, i.top, i.right, i.bottom);
        return WindowInsets.CONSUMED;
      });
    }
    setContentView(root);
    if (state == null) web.loadUrl(HOME); else web.restoreState(state);
  }

  @Override protected void onSaveInstanceState(Bundle out) {
    super.onSaveInstanceState(out);
    web.saveState(out);
  }

  @Override public boolean onKeyDown(int code, KeyEvent e) {
    if (code == KeyEvent.KEYCODE_BACK && web.canGoBack()) { web.goBack(); return true; }
    return super.onKeyDown(code, e);
  }
}

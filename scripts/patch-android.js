// Ajustes do projeto Android gerado pelo Capacitor: horizontal, tela cheia imersiva, tela sempre ligada.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const appId = JSON.parse(fs.readFileSync(path.join(root, 'capacitor.config.json'), 'utf8')).appId;

// 1) Orientação horizontal (qualquer lado) no AndroidManifest
const mpath = path.join(root, 'android/app/src/main/AndroidManifest.xml');
let m = fs.readFileSync(mpath, 'utf8');
if (!m.includes('android:screenOrientation')) {
  const before = m;
  m = m.replace('android:name=".MainActivity"', 'android:name=".MainActivity"\n            android:screenOrientation="sensorLandscape"');
  if (m === before) { console.error('ERRO: nao achei a MainActivity no AndroidManifest.xml'); process.exit(1); }
  fs.writeFileSync(mpath, m);
}

// 2) MainActivity: tela cheia imersiva, área do notch e tela sempre ligada
const javaRoot = path.join(root, 'android/app/src/main/java');
const target = path.join(javaRoot, ...appId.split('.'), 'MainActivity.java');
let found = target;
if (!fs.existsSync(found)) {
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  found = walk(javaRoot).find(f => f.endsWith('MainActivity.java'));
}
if (!found) { console.error('ERRO: MainActivity.java nao encontrada'); process.exit(1); }
fs.writeFileSync(found, `package ${appId};

import android.os.Build;
import android.os.Bundle;
import android.view.WindowManager;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }
        hideSystemBars();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemBars();
    }

    private void hideSystemBars() {
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        c.hide(WindowInsetsCompat.Type.systemBars());
    }
}
`);
console.log('Android ajustado: horizontal + tela cheia imersiva (' + path.relative(root, found) + ')');

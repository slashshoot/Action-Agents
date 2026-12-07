# Action Agents – projeto Android (Capacitor)

Jogo TPS com parkour feito em HTML + JavaScript + Three.js, empacotado com Capacitor.
O código do jogo está em `src/index.html`. O Three.js é embutido localmente (nada de CDN).

## Estrutura
- `src/index.html` – o jogo (movimentação, humanoide, câmera, controles touch)
- `scripts/prepare-www.js` – monta `www/` e copia o Three.js do pacote `three@0.128.0`
- `scripts/patch-android.js` – força horizontal, tela cheia imersiva e tela sempre ligada
- `capacitor.config.json` – nome/ID do app (`com.actionagents.game`)
- `assets/` – ícone do app
- `.github/workflows/build-apk.yml` – compila o APK na nuvem (GitHub Actions)

## Compilar na nuvem (sem PC)
Veja o passo a passo no chat. Resumo: crie um repositório, envie o ZIP + `build-apk.yml`,
mova o `.yml` para `.github/workflows/`, abra a aba Actions e baixe o APK em Releases.

## Compilar no PC (opcional)
Requisitos: Node 22+, Android Studio (JDK 21 e SDK 36).
```
npm install
npm run build
npm run android:add
npm run sync
cd android && ./gradlew assembleDebug
```
APK: `android/app/build/outputs/apk/debug/app-debug.apk`

## Instalar no celular
Abra o APK e permita "instalar apps desconhecidos" para o app que o abriu (navegador/Arquivos).
Esse APK é de depuração (assinado com a chave debug): serve para testar e instalar direto.
Para a Play Store será preciso gerar um AAB assinado (etapa futura).

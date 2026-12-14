# Kebab Anomalies

Juego de terror psicológico en 3D. Sirve kebabs de madrugada, vigila las cámaras y descubre quién no es humano.

- Web y juego en el navegador: se publican con GitHub Pages (`index.html` y `play/`).
- Android (APK) y Windows (.exe): se generan con GitHub Actions al crear una etiqueta `v*` (por ejemplo `v1.0.0`) y quedan en **Releases**.
- TikTok: https://www.tiktok.com/@kebab.anomalies6

## Publicar
1. Sube este repositorio a GitHub (rama `main`).
2. **Settings → Pages → Source: GitHub Actions**.
3. Crea la versión: `git tag v1.0.0 && git push origin v1.0.0`. Las acciones *Build Android APK* y *Build Windows* adjuntan `Kebab-Anomalies.apk`, `Kebab-Anomalies-Setup.exe` y `Kebab-Anomalies-Portable.exe` a la release.

## Estructura
- `index.html`, `assets/`: página web del juego.
- `game/`: el juego (`index.html` + `three.min.js` r128, funciona sin conexión).
- `electron/`, `package.json`: empaquetado para Windows.
- `android-app/`: configuración de Capacitor para el APK.
- `.github/workflows/`: compilación automática.

## Probar en local
`npm install && npm start` abre el juego como app de escritorio.

## Desplegar en Vercel
1. En vercel.com → **Add New → Project** → importa este repositorio de GitHub. No cambies nada: `vercel.json` ya define el build.
2. Edita en `index.html` la etiqueta `<meta name="repo" ...>` con la URL de tu repositorio para que los botones de descarga apunten a tus Releases.
3. Alternativa por terminal: `npx vercel --prod` desde la raíz del repositorio.

## Voces del doblaje
Si tienes grabaciones reales, ponlas en `game/audio/es/llamadas/<id>.mp3` (o `.ogg`/`.wav`, por ejemplo `tel_01.mp3`) y el juego las usará en lugar de la voz sintética del sistema. Sin archivos, usa la voz en español de España que tenga instalada el dispositivo.

# App Ventas Presenciales (Joyería Aravena)

## Dónde está el código
- `src/app.jsx` — **todo el código React de la app** (se edita aquí).
- `Calculadora_Joyeria.html` — estilos (CSS), conexión a Firebase y carga de scripts.
- `app.bundle.js` — **generado**, no editar a mano.
- `sw.js` — service worker (caché offline).
- `vendor/` — React 18.3.1 (UMD) servido desde la app; no volver a cargarlo desde unpkg.com.
- `js/` y `components/` — copias antiguas, la app no las usa.

## Después de cambiar `src/app.jsx`
```bash
npm install      # solo la primera vez
npm run build    # compila src/app.jsx -> app.bundle.js y actualiza ?v= en el HTML y sw.js
```
Subir `src/app.jsx`, `app.bundle.js`, `Calculadora_Joyeria.html` y `sw.js` juntos.
Subir también `CACHE_NAME` en `sw.js` (vNNN) en cada versión publicada.

No volver a cargar Babel en el navegador: compilar el JSX en cada apertura tardaba ~8 s en celulares lentos.

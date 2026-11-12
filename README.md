# ScreenNotes Web 🌐

Sitio web oficial y portal de verificación para **[ScreenNotes](https://github.com/CrisChuquiruna/ScreenNotes)**.

---

## 📌 Rutas Disponibles

- **`/` (Inicio):** Landing page de presentación moderna y minimalista con descarga directa de instaladores (`.exe`, `.msi`, `.deb`, `.AppImage`, `.rpm`), desglose de características (rutinas con time-blocking, notas markdown con tarjetas de color, widget de Google Calendar) y comparativa de rendimiento Tauri vs Electron.
- **`/privacy` (Política de Privacidad):** Cumple estrictamente con las directrices de verificación de **Google OAuth 2.0**, detallando el uso de los alcances (`calendar.events.readonly`, `email`, `profile`), almacenamiento 100% local sin servidores externos, revocación de acceso y la cláusula obligatoria de cumplimiento **Google Limited Use**.
- **`/terms` (Términos de Servicio):** Términos bajo la Licencia MIT, exención de responsabilidad, condiciones de uso de servicios de terceros y contacto.

---

## 🛠️ Tecnologías

- **React 19**
- **TypeScript**
- **Vite**
- **Tailwind CSS v4**
- **React Router 7**
- **Lucide Icons**

---

## 🚀 Desarrollo y Despliegue

### Modo Desarrollo
```bash
npm run dev
```

### Compilar para Producción
```bash
npm run build
```

### Despliegue en 1 Clic
El repositorio incluye preconfiguración para:
- **Vercel** (`vercel.json`) con redirección de rutas SPA.
- **Netlify / Cloudflare Pages** (`public/_redirects`).

---

## 🔑 Configuración en Google Cloud Console (Para Verificación de OAuth)

Al solicitar la verificación de la app en la consola de Google:
1. **Página principal de la aplicación:** `https://tu-dominio.com`
2. **Vínculo a la Política de Privacidad:** `https://tu-dominio.com/privacy`
3. **Vínculo a las Condiciones del Servicio:** `https://tu-dominio.com/terms`
4. **Dominios autorizados:** `tu-dominio.com`

import {
  Download,
  Calendar,
  Clock,
  CheckSquare,
  Zap,
  HardDrive,
  Cpu,
  ShieldCheck,
  ExternalLink,
  Laptop,
  Check,
  FileText
} from 'lucide-react';

const DOWNLOAD_LINKS = {
  winExe: 'https://github.com/CrisChuquiruna/ScreenNotes/releases/download/v0.1.0/ScreenNotes_0.1.0_x64-setup.exe',
  winMsi: 'https://github.com/CrisChuquiruna/ScreenNotes/releases/download/v0.1.0/ScreenNotes_0.1.0_x64_en-US.msi',
  linuxDeb: 'https://github.com/CrisChuquiruna/ScreenNotes/releases/download/v0.1.0/ScreenNotes_0.1.0_amd64.deb',
  linuxAppImage: 'https://github.com/CrisChuquiruna/ScreenNotes/releases/download/v0.1.0/ScreenNotes_0.1.0_amd64.AppImage',
  linuxRpm: 'https://github.com/CrisChuquiruna/ScreenNotes/releases/download/v0.1.0/ScreenNotes-0.1.0-1.x86_64.rpm',
};

export const HomePage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 space-y-20">
      {/* Notion-style Page Header & Hero */}
      <section className="text-left space-y-6">
        {/* Page Icon (Notion style) */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl border border-[#e3e2de] bg-[#fbfbfa] p-2 flex items-center justify-center shadow-xs">
            <img src="/icon.png" alt="ScreenNotes Icon" className="w-8 h-8 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium px-2 py-0.5 rounded bg-[#f1f1ef] text-[#787774] border border-[#e3e2de]">
              Versión v0.1.0
            </span>
            <span className="text-xs font-medium px-2 py-0.5 rounded bg-[#f1f1ef] text-[#787774] border border-[#e3e2de]">
              Tauri v2 + Rust
            </span>
          </div>
        </div>

        {/* Title */}
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-5xl font-bold text-[#191919] tracking-tight leading-tight">
            ScreenNotes
          </h1>
          <p className="text-base sm:text-lg text-[#5a5a58] max-w-2xl leading-relaxed">
            Un organizador de escritorio ultraligero y minimalista para gestionar tus rutinas diarias, bloques de tiempo, notas rápidas y próximas actividades de Google Calendar sin salir de tu espacio de trabajo.
          </p>
        </div>

        {/* Direct Download Action Bar */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={DOWNLOAD_LINKS.winExe}
            download
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#191919] hover:bg-[#2f3437] text-white text-xs sm:text-sm font-medium transition-all shadow-xs active:scale-98"
          >
            <Download className="w-4 h-4" />
            <span>Descarga Directa para Windows (.exe)</span>
            <span className="text-[11px] font-mono text-[#9b9a97] pl-1 border-l border-white/20">
              ~2.8 MB
            </span>
          </a>

          <a
            href="#downloads"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md bg-[#f7f6f3] hover:bg-[#ececeb] text-[#37352f] text-xs sm:text-sm font-medium border border-[#e3e2de] transition-colors"
          >
            <Laptop className="w-3.5 h-3.5 text-[#787774]" />
            <span>Otras descargas (.deb, .msi, .AppImage)</span>
          </a>
        </div>

        {/* Notion Callout Box */}
        <div className="p-4 rounded-lg bg-[#f7f6f3] border border-[#e3e2de] flex items-start gap-3 text-xs sm:text-sm text-[#37352f]">
          <span className="text-base leading-none select-none">📌</span>
          <div className="space-y-1">
            <p className="font-medium text-[#191919]">
              Pensado para desarrolladores, creadores y profesionales
            </p>
            <p className="text-[#787774] leading-relaxed">
              ScreenNotes vive como una ventana flotante o fijada sobre tu barra de tareas, consumiendo apenas ~30 MB de memoria RAM frente a los cientos de megas habituales de otras herramientas.
            </p>
          </div>
        </div>
      </section>

      {/* Notion-style Desktop App Preview Card */}
      <section className="space-y-3">
        <div className="flex items-center justify-between text-xs text-[#787774] px-1">
          <span className="font-medium text-[#37352f]">Vista previa de la interfaz de escritorio</span>
          <span>Modo oscuro nativo • Anclable al reloj</span>
        </div>

        <div className="rounded-xl border border-[#e3e2de] bg-[#0c1017] p-4 sm:p-6 text-white shadow-sm overflow-hidden">
          {/* Header of the simulated desktop app */}
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              <span className="text-xs font-semibold text-slate-300 pl-2">ScreenNotes</span>
            </div>

            {/* Google Calendar indicator */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs">
              <Clock className="w-3.5 h-3.5" />
              <span>En 20m: Daily Standup & Review</span>
            </div>
          </div>

          {/* Days bar */}
          <div className="grid grid-cols-7 gap-1.5 mb-4 text-center text-xs">
            {['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM'].map((d, i) => (
              <div
                key={d}
                className={`py-1.5 rounded text-[11px] font-semibold ${
                  i === 0
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                    : 'bg-white/5 text-slate-400'
                }`}
              >
                {d}
              </div>
            ))}
          </div>

          {/* Daily focus banner */}
          <div className="mb-4 p-2.5 rounded-md bg-white/5 border border-white/10 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-400">Foco del día:</span>
              <span className="font-medium text-white px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300">
                Desarrollo Backend & Integraciones
              </span>
            </div>
            <span className="text-[11px] text-slate-400">3 tareas hoy</span>
          </div>

          {/* Time block and notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-md bg-white/5 border border-white/10 space-y-2 text-xs">
              <div className="flex items-center justify-between text-sky-400 font-semibold">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> 09:00 - 13:00
                </span>
                <span className="text-[10px] text-slate-400">BLOQUE MATUTINO</span>
              </div>
              <div className="space-y-1.5 text-slate-300 text-[11px]">
                <div className="flex items-center gap-2">
                  <CheckSquare className="w-3.5 h-3.5 text-sky-400" />
                  <span>Revisar tickets de soporte y backlog</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckSquare className="w-3.5 h-3.5 text-sky-400" />
                  <span>Validar flujo OAuth 2.0 con Google</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <div className="w-3.5 h-3.5 rounded border border-slate-600" />
                  <span>Publicar nueva versión compilada</span>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-md bg-amber-500/10 border border-amber-500/20 space-y-2 text-xs">
              <div className="flex items-center justify-between text-amber-300 font-medium">
                <span>📝 Nota Rápida (Markdown)</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200">
                  Color Amber
                </span>
              </div>
              <p className="text-[11px] text-slate-200 leading-relaxed">
                Recordar verificar la verificación de privacidad de Google y revisar los endpoints antes de enviar la app a producción.
              </p>
              <div className="text-[10px] text-slate-400 pt-1 border-t border-white/5">
                Guardado automáticamente en LocalStorage
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notion-style Features Table / Grid */}
      <section id="features" className="space-y-6 pt-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-[#191919]">
            Funcionalidades principales
          </h2>
          <p className="text-xs sm:text-sm text-[#787774]">
            Todo lo necesario para organizar tus días sin complicaciones ni sobrecargas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg border border-[#e3e2de] bg-white space-y-2 hover:border-[#aeaca6] transition-colors">
            <div className="flex items-center gap-2 text-[#191919] font-semibold text-sm">
              <Clock className="w-4 h-4 text-[#787774]" />
              <span>Time-Blocking & Rutinas Semanales</span>
            </div>
            <p className="text-xs text-[#5a5a58] leading-relaxed">
              Asigna a cada día de la semana un objetivo central y crea franjas horarias con listas de verificación interactivas para seguir tu progreso.
            </p>
          </div>

          <div className="p-4 rounded-lg border border-[#e3e2de] bg-white space-y-2 hover:border-[#aeaca6] transition-colors">
            <div className="flex items-center gap-2 text-[#191919] font-semibold text-sm">
              <FileText className="w-4 h-4 text-[#787774]" />
              <span>Notas Rápidas en Markdown</span>
            </div>
            <p className="text-xs text-[#5a5a58] leading-relaxed">
              Editor ligero con formato Markdown, listas de chequeo y organización por códigos de color (*slate, amber, emerald, violet, rose, sky*).
            </p>
          </div>

          <div className="p-4 rounded-lg border border-[#e3e2de] bg-white space-y-2 hover:border-[#aeaca6] transition-colors">
            <div className="flex items-center gap-2 text-[#191919] font-semibold text-sm">
              <Calendar className="w-4 h-4 text-[#787774]" />
              <span>Próximas Actividades con Google Calendar</span>
            </div>
            <p className="text-xs text-[#5a5a58] leading-relaxed">
              Conexión directa mediante Google OAuth con alcance de solo lectura para avisarte cuándo comienza tu siguiente reunión (*"En 15m"*).
            </p>
          </div>

          <div className="p-4 rounded-lg border border-[#e3e2de] bg-white space-y-2 hover:border-[#aeaca6] transition-colors">
            <div className="flex items-center gap-2 text-[#191919] font-semibold text-sm">
              <ShieldCheck className="w-4 h-4 text-[#787774]" />
              <span>Privacidad 100% Local</span>
            </div>
            <p className="text-xs text-[#5a5a58] leading-relaxed">
              Tus notas, bloques de tiempo y tokens de acceso se quedan únicamente en el disco de tu ordenador. Cero servidores intermediarios.
            </p>
          </div>
        </div>
      </section>

      {/* Notion-style Performance Comparison Section */}
      <section id="performance" className="space-y-6 pt-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-[#191919]">
            Rendimiento: Arquitectura Tauri v2 vs Electron
          </h2>
          <p className="text-xs sm:text-sm text-[#787774]">
            ScreenNotes aprovecha Rust y el motor web nativo del sistema para una huella mínima.
          </p>
        </div>

        <div className="border border-[#e3e2de] rounded-lg overflow-hidden bg-white">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#f7f6f3] border-b border-[#e3e2de] text-[#787774]">
              <tr>
                <th className="py-2.5 px-4 font-semibold">Métrica</th>
                <th className="py-2.5 px-4 font-semibold text-[#191919]">ScreenNotes (Tauri v2)</th>
                <th className="py-2.5 px-4 font-semibold">Alternativas tradicionales (Electron)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e9e9e7] text-[#37352f]">
              <tr>
                <td className="py-3 px-4 font-medium flex items-center gap-1.5">
                  <HardDrive className="w-3.5 h-3.5 text-[#787774]" />
                  Tamaño de descarga
                </td>
                <td className="py-3 px-4 font-semibold text-[#191919] bg-[#fbfbfa]">
                  ~2.8 MB (NSIS)
                </td>
                <td className="py-3 px-4 text-[#787774]">
                  ~80 MB – 150 MB
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-[#787774]" />
                  Consumo de memoria RAM
                </td>
                <td className="py-3 px-4 font-semibold text-[#191919] bg-[#fbfbfa]">
                  ~25 MB – 40 MB
                </td>
                <td className="py-3 px-4 text-[#787774]">
                  ~150 MB – 300 MB
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#787774]" />
                  Backend nativo
                </td>
                <td className="py-3 px-4 font-semibold text-[#191919] bg-[#fbfbfa]">
                  Rust compilado nativo
                </td>
                <td className="py-3 px-4 text-[#787774]">
                  Node.js empaquetado
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Notion-style Direct Downloads Section */}
      <section id="downloads" className="space-y-6 pt-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-[#191919]">
            Descargas directas
          </h2>
          <p className="text-xs sm:text-sm text-[#787774]">
            Haz clic en cualquiera de los enlaces para descargar directamente el instalador oficial sin intermediarios.
          </p>
        </div>

        <div className="space-y-2">
          {/* Windows EXE */}
          <div className="p-3.5 rounded-lg border border-[#e3e2de] bg-white hover:border-[#aeaca6] flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm text-[#191919]">Windows Setup (.exe)</span>
                <span className="text-[10px] font-medium px-1.5 py-0.2 rounded bg-[#f1f1ef] text-[#5a5a58] border border-[#e3e2de]">
                  Recomendado
                </span>
              </div>
              <p className="text-xs text-[#787774]">
                Instalador estándar NSIS para Windows 10 y 11 (64-bit) con accesos directos automáticos.
              </p>
            </div>
            <a
              href={DOWNLOAD_LINKS.winExe}
              download
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#191919] hover:bg-[#2f3437] text-white text-xs font-medium transition-colors shadow-xs shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Descargar .exe (2.8 MB)</span>
            </a>
          </div>

          {/* Windows MSI */}
          <div className="p-3.5 rounded-lg border border-[#e3e2de] bg-white hover:border-[#aeaca6] flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm text-[#191919]">Windows Installer (.msi)</span>
              </div>
              <p className="text-xs text-[#787774]">
                Paquete MSI para entornos corporativos o administrados.
              </p>
            </div>
            <a
              href={DOWNLOAD_LINKS.winMsi}
              download
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#f7f6f3] hover:bg-[#ececeb] text-[#191919] border border-[#e3e2de] text-xs font-medium transition-colors shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Descargar .msi (3.9 MB)</span>
            </a>
          </div>

          {/* Linux DEB */}
          <div className="p-3.5 rounded-lg border border-[#e3e2de] bg-white hover:border-[#aeaca6] flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm text-[#191919]">Linux Debian / Ubuntu (.deb)</span>
              </div>
              <p className="text-xs text-[#787774]">
                Paquete nativo para Ubuntu, Debian, Linux Mint y derivados (<code className="text-[11px] bg-[#f1f1ef] px-1 py-0.5 rounded">sudo dpkg -i</code>).
              </p>
            </div>
            <a
              href={DOWNLOAD_LINKS.linuxDeb}
              download
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#f7f6f3] hover:bg-[#ececeb] text-[#191919] border border-[#e3e2de] text-xs font-medium transition-colors shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Descargar .deb (4.4 MB)</span>
            </a>
          </div>

          {/* Linux AppImage */}
          <div className="p-3.5 rounded-lg border border-[#e3e2de] bg-white hover:border-[#aeaca6] flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm text-[#191919]">Linux Portable (.AppImage)</span>
              </div>
              <p className="text-xs text-[#787774]">
                Ejecutable portátil universal para cualquier distribución Linux sin instalar dependencias.
              </p>
            </div>
            <a
              href={DOWNLOAD_LINKS.linuxAppImage}
              download
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#f7f6f3] hover:bg-[#ececeb] text-[#191919] border border-[#e3e2de] text-xs font-medium transition-colors shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Descargar .AppImage</span>
            </a>
          </div>

          {/* Linux RPM */}
          <div className="p-3.5 rounded-lg border border-[#e3e2de] bg-white hover:border-[#aeaca6] flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm text-[#191919]">Linux Fedora / RHEL (.rpm)</span>
              </div>
              <p className="text-xs text-[#787774]">
                Paquete para Fedora, openSUSE, RHEL y distribuciones basadas en RPM.
              </p>
            </div>
            <a
              href={DOWNLOAD_LINKS.linuxRpm}
              download
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#f7f6f3] hover:bg-[#ececeb] text-[#191919] border border-[#e3e2de] text-xs font-medium transition-colors shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Descargar .rpm (4.4 MB)</span>
            </a>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-[#f7f6f3] border border-[#e3e2de] flex items-center justify-between text-xs text-[#787774]">
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-emerald-600" />
            Todos los binarios están firmados y compilados con GitHub Actions CI/CD.
          </span>
          <a
            href="https://github.com/CrisChuquiruna/ScreenNotes/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#37352f] hover:underline inline-flex items-center gap-1 font-medium"
          >
            Ver releases en GitHub <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </section>
    </div>
  );
};

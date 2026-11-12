import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Calendar, Key, Trash2, ArrowLeft, ExternalLink } from 'lucide-react';

export const PrivacyPolicyPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      {/* Back to Home */}
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs text-[#787774] hover:text-[#191919] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Volver a ScreenNotes
        </Link>
      </div>

      {/* Notion Document Header */}
      <div className="space-y-4 border-b border-[#e9e9e7] pb-8 mb-8">
        <div className="flex items-center gap-2">
          <span className="text-2xl select-none">🛡️</span>
          <span className="text-xs font-medium px-2 py-0.5 rounded bg-[#f1f1ef] text-[#787774] border border-[#e3e2de]">
            Verificación y Cumplimiento
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#191919] tracking-tight">
          Política de Privacidad de ScreenNotes
        </h1>
        <p className="text-xs text-[#787774]">
          Última actualización y fecha de entrada en vigencia: <strong>4 de Noviembre de 2026</strong>
        </p>
      </div>

      {/* Notion Callout Box */}
      <div className="p-4 rounded-lg bg-[#f7f6f3] border border-[#e3e2de] mb-10 text-xs sm:text-sm text-[#37352f] flex items-start gap-3">
        <span className="text-lg leading-none select-none">💡</span>
        <div className="space-y-1">
          <p className="font-semibold text-[#191919]">Resumen rápido de privacidad</p>
          <p className="text-[#5a5a58] leading-relaxed">
            <strong>ScreenNotes</strong> es una aplicación de escritorio de código abierto creada por <strong>Cristian Chuquiruna</strong>. No operamos servidores externos para recopilar ni vender tus datos. Tus notas, rutinas y tokens de acceso se almacenan exclusivamente en el disco local de tu equipo.
          </p>
        </div>
      </div>

      {/* Policy Content */}
      <div className="space-y-8 text-xs sm:text-sm text-[#37352f] leading-relaxed">
        {/* Section 1 */}
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#191919]">
            1. Identidad de la Aplicación y del Desarrollador
          </h2>
          <p className="text-[#5a5a58]">
            Esta Política de Privacidad describe el tratamiento de datos realizado por <strong>ScreenNotes</strong> («la Aplicación», «nosotros» o «nuestro»), una aplicación de escritorio desarrollada por <strong>Cristian Chuquiruna</strong> (<a href="https://github.com/CrisChuquiruna/ScreenNotes" target="_blank" rel="noopener noreferrer" className="text-[#191919] underline font-medium">repositorio oficial en GitHub</a>).
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#191919]">
            2. Tipos de Datos Procesados
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-lg border border-[#e3e2de] bg-[#fbfbfa] space-y-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-[#191919] text-xs">
                <Lock className="w-3.5 h-3.5 text-[#787774]" />
                <span>Datos Locales del Usuario</span>
              </div>
              <p className="text-[11px] text-[#5a5a58] leading-relaxed">
                Tus notas en Markdown, rutinas por día de la semana y bloques de horarios. Se almacenan 100% en el almacenamiento local de tu máquina.
              </p>
            </div>

            <div className="p-3.5 rounded-lg border border-[#e3e2de] bg-[#fbfbfa] space-y-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-[#191919] text-xs">
                <Calendar className="w-3.5 h-3.5 text-[#787774]" />
                <span>Datos de Google Calendar (Opcional)</span>
              </div>
              <p className="text-[11px] text-[#5a5a58] leading-relaxed">
                Si conectas tu cuenta de Google mediante OAuth 2.0, consultamos tus eventos próximos para calcular y mostrar el aviso de tiempo restante.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3 - Google Scopes and Mandatory Limited Use Statement */}
        <section className="space-y-4 p-5 rounded-lg border border-[#e3e2de] bg-[#fbfbfa]">
          <h2 className="text-base sm:text-lg font-bold text-[#191919] flex items-center gap-2">
            <Key className="w-4 h-4 text-[#787774]" />
            3. Permisos de Google API solicitados
          </h2>
          <p className="text-xs text-[#5a5a58]">
            ScreenNotes únicamente solicita los alcances (scopes) mínimos indispensables:
          </p>

          <div className="space-y-2 text-xs">
            <div className="p-3 rounded border border-[#e3e2de] bg-white space-y-1">
              <code className="text-[11px] font-mono text-[#191919] block font-semibold">
                https://www.googleapis.com/auth/calendar.events.readonly
              </code>
              <p className="text-[#5a5a58]">
                <strong>Solo lectura de eventos del calendario:</strong> Utilizado exclusivamente para consultar el título, horario de inicio y fin, y calcular la cuenta regresiva (ej. "En 20m"). <em>ScreenNotes no puede crear, alterar ni borrar eventos.</em>
              </p>
            </div>

            <div className="p-3 rounded border border-[#e3e2de] bg-white space-y-1">
              <code className="text-[11px] font-mono text-[#191919] block font-semibold">
                email y profile
              </code>
              <p className="text-[#5a5a58]">
                <strong>Identificación local:</strong> Utilizado únicamente para mostrar en los ajustes locales qué cuenta se encuentra vinculada.
              </p>
            </div>
          </div>

          {/* Mandatory Google Limited Use Statement Callout */}
          <div className="p-3.5 rounded border border-[#d3d1cb] bg-[#f7f6f3] space-y-2 text-xs">
            <p className="font-semibold text-[#191919] uppercase tracking-wide text-[10px]">
              Cláusula de Uso Limitado de Google (Google Limited Use Disclosure)
            </p>
            <p className="italic text-[#37352f] leading-relaxed">
              "El uso y la transferencia que hace ScreenNotes a cualquier otra aplicación de la información recibida a través de las APIs de Google se apegan a la{' '}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-[#191919]"
              >
                Política de Datos de Usuario de los Servicios de las APIs de Google
              </a>
              , incluidos los requisitos de Uso Limitado."
            </p>
            <p className="italic text-[#787774] text-[11px] pt-0.5">
              English: <em>"ScreenNotes' use and transfer to any other app of information received from Google APIs will adhere to the{' '}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements."</em>
            </p>
          </div>
        </section>

        {/* Section 4 */}
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#191919]">
            4. No venta ni transferencia de información a terceros
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-[#5a5a58]">
            <li><strong>Nunca vendemos, alquilamos ni comercializamos</strong> datos con anunciantes ni corredores de datos.</li>
            <li><strong>No existen servidores externos intermediarios:</strong> Las llamadas de red viajan de manera directa y cifrada (HTTPS/TLS) entre tu equipo y Google APIs.</li>
            <li><strong>No usamos datos para entrenamiento de IA:</strong> Los datos de Google jamás se utilizan para entrenar modelos de Inteligencia Artificial ni para publicidad dirigida.</li>
          </ul>
        </section>

        {/* Section 5 */}
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#191919]">
            5. Almacenamiento, Retención y Seguridad
          </h2>
          <p className="text-[#5a5a58]">
            Todos los tokens y eventos en caché se guardan exclusivamente en el almacenamiento local de tu dispositivo. No mantenemos bases de datos externas ni registros remotos de tu actividad.
          </p>
        </section>

        {/* Section 6 */}
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#191919] flex items-center gap-1.5">
            <Trash2 className="w-4 h-4 text-[#787774]" />
            6. Revocación y Eliminación Inmediata de Datos
          </h2>
          <p className="text-[#5a5a58]">
            Puedes eliminar todos tus datos en cualquier momento:
          </p>
          <ol className="list-decimal pl-5 space-y-1 text-[#5a5a58]">
            <li>Haciendo clic en el botón <strong>"Desconectar / Cerrar sesión"</strong> en la app para borrar al instante tokens y eventos locales.</li>
            <li>
              Revocando los permisos de ScreenNotes directamente desde tu cuenta de Google en{' '}
              <a
                href="https://myaccount.google.com/permissions"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-medium text-[#191919] inline-flex items-center gap-0.5"
              >
                myaccount.google.com/permissions
                <ExternalLink className="w-3 h-3" />
              </a>.
            </li>
          </ol>
        </section>

        {/* Section 7 */}
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#191919]">
            7. Modificaciones a esta Política
          </h2>
          <p className="text-[#5a5a58]">
            Cualquier modificación futura será publicada en esta página web con la fecha actualizada.
          </p>
        </section>

        {/* Section 8 - Contact */}
        <section className="p-4 rounded-lg border border-[#e3e2de] bg-[#fbfbfa] space-y-2">
          <h2 className="text-base font-bold text-[#191919]">
            8. Contacto
          </h2>
          <p className="text-xs text-[#5a5a58]">
            Para cualquier inquietud sobre la privacidad de ScreenNotes:
          </p>
          <div className="text-xs text-[#37352f] space-y-1">
            <p><strong>Desarrollador:</strong> Cristian Chuquiruna</p>
            <p>
              <strong>Correo electrónico:</strong>{' '}
              <a
                href="mailto:cris.chuquiruna@gmail.com"
                className="underline hover:text-[#191919] font-medium"
              >
                cris.chuquiruna@gmail.com
              </a>
            </p>
            <p>
              <strong>GitHub:</strong>{' '}
              <a
                href="https://github.com/CrisChuquiruna/ScreenNotes"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#191919]"
              >
                github.com/CrisChuquiruna/ScreenNotes
              </a>
            </p>
            <p>
              <strong>Perfil:</strong>{' '}
              <a
                href="https://www.linkedin.com/in/crischuquiruna/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#191919]"
              >
                linkedin.com/in/crischuquiruna
              </a>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

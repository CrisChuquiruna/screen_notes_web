import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Mail } from 'lucide-react';

export const TermsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      {/* Back button */}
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
          <span className="text-2xl select-none">📄</span>
          <span className="text-xs font-medium px-2 py-0.5 rounded bg-[#f1f1ef] text-[#787774] border border-[#e3e2de]">
            Acuerdo Legal
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#191919] tracking-tight">
          Términos y Condiciones de Uso
        </h1>
        <p className="text-xs text-[#787774]">
          Última actualización: <strong>4 de Noviembre de 2026</strong>
        </p>
      </div>

      {/* Notion Callout Box */}
      <div className="p-4 rounded-lg bg-[#f7f6f3] border border-[#e3e2de] mb-10 text-xs sm:text-sm text-[#37352f] flex items-start gap-3">
        <span className="text-lg leading-none select-none">⚖️</span>
        <div className="space-y-1">
          <p className="font-semibold text-[#191919]">Condiciones claras y de código abierto</p>
          <p className="text-[#5a5a58] leading-relaxed">
            ScreenNotes es un proyecto de software libre bajo la Licencia MIT. El uso de ScreenNotes es completamente gratuito y no requiere pagos, suscripciones ni creación de cuentas en servidores propios.
          </p>
        </div>
      </div>

      {/* Terms Content */}
      <div className="space-y-8 text-xs sm:text-sm text-[#37352f] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#191919]">1. Aceptación de los Términos</h2>
          <p className="text-[#5a5a58]">
            Al descargar, instalar o utilizar la aplicación ScreenNotes o acceder a este sitio web, aceptas quedar sujeto a los presentes Términos de Servicio. Si no estás de acuerdo, te sugerimos no utilizar el software.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#191919]">2. Licencia MIT y Gratuidad</h2>
          <p className="text-[#5a5a58]">
            ScreenNotes se distribuye públicamente bajo los términos de la Licencia MIT. Se otorga permiso a cualquier persona para usar, estudiar, copiar y distribuir el software sin restricciones, siempre que se conserve el aviso de derechos de autor original.
          </p>
          <p className="text-[#191919] font-medium pt-1">
            El uso de ScreenNotes es completamente gratuito y no requiere pagos, suscripciones ni creación de cuentas en servidores propios.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#191919]">3. Servicios de Terceros y Google APIs</h2>
          <p className="text-[#5a5a58]">
            La integración opcional con Google Calendar opera exclusivamente como un cliente local que consulta datos para visualización en pantalla. Dicha integración cumple con los Términos de Google y la Google API Services User Data Policy, incluyendo las reglas de Uso Limitado.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#191919]">4. Exención de Garantías (AS IS)</h2>
          <div className="p-3.5 rounded border border-[#e3e2de] bg-[#fbfbfa] text-xs text-[#5a5a58] space-y-1 font-mono">
            <p className="uppercase font-semibold text-[#191919] text-[11px]">Software Provisto "Tal Cual":</p>
            <p>
              El software se proporciona "tal cual", sin garantía de ningún tipo, explícita o implícita. En ningún caso los autores o titulares de derechos serán responsables de reclamos, daños u otras responsabilidades derivadas del uso del software.
            </p>
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#191919]">5. Modificaciones</h2>
          <p className="text-[#5a5a58]">
            Nos reservamos el derecho de modificar estos términos cuando sea necesario mediante su publicación actualizada en este sitio web.
          </p>
        </section>

        <section className="p-4 rounded-lg border border-[#e3e2de] bg-[#fbfbfa] space-y-2">
          <h2 className="text-base font-bold text-[#191919]">6. Contacto y Soporte</h2>
          <p className="text-xs text-[#5a5a58] leading-relaxed">
            Desarrollado y mantenido por <strong>Cristian Chuquiruna</strong>. Para consultas, sugerencias o soporte puedes escribir a{' '}
            <a
              href="mailto:cris.chuquiruna@gmail.com"
              className="text-[#191919] underline font-medium hover:text-black inline-flex items-center gap-1"
            >
              <Mail className="w-3.5 h-3.5" />
              cris.chuquiruna@gmail.com
            </a>{' '}
            o abrir un issue en nuestro repositorio de{' '}
            <a
              href="https://github.com/CrisChuquiruna/ScreenNotes"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#191919] underline font-medium inline-flex items-center gap-0.5"
            >
              GitHub <ExternalLink className="w-3 h-3" />
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
};

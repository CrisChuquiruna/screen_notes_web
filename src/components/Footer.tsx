import { Link } from 'react-router-dom';
import { Shield, FileText, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export const Footer = () => {
  return (
    <footer className="w-full bg-[#fbfbfa] border-t border-[#e9e9e7] text-[#787774] text-xs mt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Col 1 */}
          <div className="md:col-span-2 space-y-2">
            <div className="flex items-center gap-2">
              <img src="/icon.png" alt="ScreenNotes Logo" className="w-5 h-5 rounded border border-[#e3e2de]" />
              <span className="font-semibold text-[#191919] text-sm">ScreenNotes</span>
            </div>
            <p className="text-[#787774] max-w-sm leading-relaxed">
              Compañero de productividad de escritorio ultra-ligero y minimalista. Desarrollado con Tauri v2, Rust y React.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <a
                href="https://github.com/CrisChuquiruna/ScreenNotes"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded hover:bg-[#ececeb] hover:text-[#191919] transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/crischuquiruna/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded hover:bg-[#ececeb] hover:text-[#191919] transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div className="space-y-2">
            <h4 className="font-semibold text-[#37352f] uppercase tracking-wider text-[11px]">
              Legal
            </h4>
            <ul className="space-y-1.5">
              <li>
                <Link
                  to="/privacy"
                  className="flex items-center gap-1.5 hover:text-[#191919] transition-colors"
                >
                  <Shield className="w-3.5 h-3.5" />
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="flex items-center gap-1.5 hover:text-[#191919] transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Términos de Servicio
                </Link>
              </li>
              <li>
                <a
                  href="https://developers.google.com/terms/api-services-user-data-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-[#191919] transition-colors"
                >
                  <span>Google User Data Policy</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-2">
            <h4 className="font-semibold text-[#37352f] uppercase tracking-wider text-[11px]">
              Descargas Directas
            </h4>
            <ul className="space-y-1.5">
              <li>
                <a
                  href="https://github.com/CrisChuquiruna/ScreenNotes/releases/download/v0.1.0/ScreenNotes_0.1.0_x64-setup.exe"
                  download
                  className="hover:text-[#191919] transition-colors font-medium text-[#37352f]"
                >
                  Windows Setup (.exe)
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/CrisChuquiruna/ScreenNotes/releases/download/v0.1.0/ScreenNotes_0.1.0_x64_en-US.msi"
                  download
                  className="hover:text-[#191919] transition-colors"
                >
                  Windows Package (.msi)
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/CrisChuquiruna/ScreenNotes/releases/download/v0.1.0/ScreenNotes_0.1.0_amd64.deb"
                  download
                  className="hover:text-[#191919] transition-colors"
                >
                  Linux Debian / Ubuntu (.deb)
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/CrisChuquiruna/ScreenNotes/releases/download/v0.1.0/ScreenNotes_0.1.0_amd64.AppImage"
                  download
                  className="hover:text-[#191919] transition-colors"
                >
                  Linux Portable (.AppImage)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[#e9e9e7] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#9b9a97]">
          <p>© {new Date().getFullYear()} ScreenNotes. Código abierto bajo Licencia MIT.</p>
          <p>
            Desarrollado por{' '}
            <a
              href="https://www.linkedin.com/in/crischuquiruna/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#37352f] hover:underline font-medium"
            >
              Cristian Chuquiruna
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

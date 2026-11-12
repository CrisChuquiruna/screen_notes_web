import { Link, useLocation } from 'react-router-dom';
import { Download, Shield, FileText } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

const DIRECT_WINDOWS_EXE =
  'https://github.com/CrisChuquiruna/ScreenNotes/releases/download/v0.1.0/ScreenNotes_0.1.0_x64-setup.exe';

export const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/90 border-b border-[#e9e9e7]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2 group">
          <img
            src="/icon.png"
            alt="ScreenNotes"
            className="w-6 h-6 rounded border border-[#e3e2de]"
          />
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm tracking-tight text-[#191919]">
              ScreenNotes
            </span>
            <span className="text-[10px] font-medium tracking-wide px-1.5 py-0.5 rounded bg-[#f1f1ef] text-[#787774] border border-[#e3e2de]">
              Desktop
            </span>
          </div>
        </Link>

        {/* Navigation links */}
        <nav className="hidden md:flex items-center gap-1 text-xs text-[#5a5a58]">
          {isHome ? (
            <>
              <a
                href="#features"
                className="px-2.5 py-1.5 rounded hover:bg-[#f1f1ef] hover:text-[#191919] transition-colors"
              >
                Funciones
              </a>
              <a
                href="#performance"
                className="px-2.5 py-1.5 rounded hover:bg-[#f1f1ef] hover:text-[#191919] transition-colors"
              >
                Rendimiento
              </a>
              <a
                href="#downloads"
                className="px-2.5 py-1.5 rounded hover:bg-[#f1f1ef] hover:text-[#191919] transition-colors"
              >
                Descargas
              </a>
            </>
          ) : (
            <Link
              to="/"
              className="px-2.5 py-1.5 rounded hover:bg-[#f1f1ef] hover:text-[#191919] transition-colors"
            >
              Inicio
            </Link>
          )}

          <Link
            to="/privacy"
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded hover:bg-[#f1f1ef] hover:text-[#191919] transition-colors ${
              location.pathname === '/privacy' ? 'bg-[#f1f1ef] text-[#191919] font-medium' : ''
            }`}
          >
            <Shield className="w-3.5 h-3.5 text-[#787774]" />
            Privacidad
          </Link>

          <Link
            to="/terms"
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded hover:bg-[#f1f1ef] hover:text-[#191919] transition-colors ${
              location.pathname === '/terms' ? 'bg-[#f1f1ef] text-[#191919] font-medium' : ''
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-[#787774]" />
            Términos
          </Link>
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/CrisChuquiruna/ScreenNotes"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-1.5 text-[#787774] hover:text-[#191919] hover:bg-[#f1f1ef] rounded transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <a
            href={DIRECT_WINDOWS_EXE}
            download
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded bg-[#191919] hover:bg-[#2f3437] text-white transition-colors shadow-xs active:scale-95"
            title="Descarga directa para Windows"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Descargar .exe</span>
          </a>
        </div>
      </div>
    </header>
  );
};

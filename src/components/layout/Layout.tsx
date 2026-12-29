import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/auth/AuthContext';
import { Logo } from '@/components/brand/Logo';
import { cn } from '@/lib/utils/format';
import { SOCIAL_PROOF } from '@/config/app';
import { SEO_CONFIG } from '@/seo/config';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-linha bg-noite/90 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* mobile: logo grande + CTA largo (cabe sem overflow) */}
        <div className="py-4 sm:hidden">
          <Link to="/" aria-label="iPlay — início">
            <Logo height={96} />
          </Link>
        </div>
        {/* desktop: linha única */}
        <div className="hidden h-28 items-center justify-between sm:flex">
          <Link to="/" aria-label="iPlay — início">
            <Logo height={104} />
          </Link>
          <nav className="flex items-center gap-2 text-sm">
            <Link
              to="/agendar"
              className="rounded-xl bg-lima px-5 py-2.5 font-bold text-noite transition hover:brightness-110 active:scale-[0.99]"
            >
              Ver preço e agendar
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

/**
 * Rodapé único (Etapa 5.1 + links da etapa 7) — mesmo conteúdo nas
 * páginas React e nas estáticas (public/). Páginas estáticas
 * (Apple Watch, iPad, tabela de preços, bairros) vão com <a> normal,
 * fora do router, para o servidor entregar o HTML delas.
 */
const FOOTER_LINK = 'block py-1 font-semibold text-nevoa hover:text-lima hover:underline';
const FOOTER_HEADING = 'text-xs font-bold uppercase tracking-[0.16em] text-lima';

export function Footer() {
  return (
    <footer className="border-t border-linha bg-noite">
      <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-cinza sm:px-6">
        <Logo height={52} />
        <p className="mt-3 font-display font-extrabold text-gelo">
          Conserto de iPhone. <span className="text-lima">Onde você estiver.</span>
        </p>
        <p className="mt-1">Atendimento onde você estiver. Veja o preço antes de agendar.</p>
        <div className="mt-8 grid grid-cols-2 gap-8 lg:grid-cols-4">
          <nav aria-label="Serviços">
            <p className={FOOTER_HEADING}>Serviços</p>
            <div className="mt-3">
              <Link to="/conserto-iphone/" className={FOOTER_LINK}>Conserto de iPhone</Link>
              <Link to="/troca-tela-iphone/" className={FOOTER_LINK}>Troca de tela</Link>
              <Link to="/troca-bateria-iphone/" className={FOOTER_LINK}>Troca de bateria</Link>
              <Link to="/troca-vidro-iphone/" className={FOOTER_LINK}>Troca de vidro</Link>
              <Link to="/vidro-traseiro-iphone/" className={FOOTER_LINK}>Vidro traseiro</Link>
              <Link to="/outros-defeitos-iphone/" className={FOOTER_LINK}>Outros defeitos</Link>
              <a href="/conserto-apple-watch/" className={FOOTER_LINK}>Apple Watch</a>
              <a href="/conserto-ipad/" className={FOOTER_LINK}>iPad</a>
            </div>
          </nav>
          <nav aria-label="Preços e ajuda">
            <p className={FOOTER_HEADING}>Preços e ajuda</p>
            <div className="mt-3">
              <a href="/quanto-custa-consertar-iphone-rj/" className={FOOTER_LINK}>Quanto custa consertar iPhone</a>
              <Link to="/orientacoes/" className={FOOTER_LINK}>Orientações</Link>
              <a href="/bairros/" className={FOOTER_LINK}>Bairros atendidos</a>
              <Link to="/agendar" className={FOOTER_LINK}>Agendar</Link>
            </div>
          </nav>
          <nav aria-label="Empresa">
            <p className={FOOTER_HEADING}>Empresa</p>
            <div className="mt-3">
              <Link to="/sobre/" className={FOOTER_LINK}>Sobre a iPlay</Link>
              <Link to="/politica-de-privacidade/" className={FOOTER_LINK}>Política de privacidade</Link>
              <a href={SOCIAL_PROOF.googleReviewsUrl} target="_blank" rel="noreferrer" className={FOOTER_LINK}>
                Avaliações no Google
              </a>
              <a href={SEO_CONFIG.instagram} target="_blank" rel="noreferrer" className={FOOTER_LINK}>
                Instagram
              </a>
            </div>
          </nav>
          <div>
            <p className={FOOTER_HEADING}>Contato</p>
            <div className="mt-3">
              <a
                href="https://wa.me/5521980047779"
                target="_blank"
                rel="noreferrer"
                className={FOOTER_LINK}
              >
                WhatsApp (21) 98004-7779
              </a>
              <a href="tel:+5521980047779" className={FOOTER_LINK}>Telefone (21) 98004-7779</a>
              <p className="py-1">Segunda a sábado, 9h às 19h</p>
              <p className="py-1">CNPJ 23.683.100/0001-65</p>
            </div>
          </div>
        </div>
        <p className="mt-8 border-t border-linha pt-5">
          A iPlay é uma assistência técnica independente, sem vínculo com a Apple.
        </p>
      </div>
    </footer>
  );
}

export function PublicLayout({ children, wide }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="min-h-dvh bg-noite">
      <Header />
      <main className={`mx-auto w-full px-4 pb-16 pt-6 sm:px-6 ${wide ? 'max-w-7xl' : 'max-w-3xl'}`}>{children}</main>
      <Footer />
    </div>
  );
}

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const link = ({ isActive }: { isActive: boolean }) =>
    cn(
      'rounded-xl px-3 py-2 text-sm font-semibold',
      isActive ? 'bg-lima text-noite' : 'text-cinza hover:bg-musgo hover:text-gelo',
    );
  const { mode, user, signOut } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="min-h-dvh bg-noite">
      <header className="border-b border-linha bg-noite">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3">
          <Link to="/admin" className="mr-2" aria-label="iPlay OS Admin">
            <Logo height={26} />
          </Link>
          <NavLink to="/admin" end className={link}>Dashboard</NavLink>
          <NavLink to="/admin/agendamentos" className={link}>Agendamentos</NavLink>
          <NavLink to="/admin/precos" className={link}>Preços</NavLink>
          <NavLink to="/admin/servicos" className={link}>Serviços</NavLink>
          <NavLink to="/admin/modelos" className={link}>Modelos</NavLink>
          <Link to="/" className="ml-auto text-sm text-cinza hover:text-gelo">← Ver site</Link>
          {mode === 'supabase' && user && (
            <button
              onClick={() => void signOut().then(() => navigate('/admin/login'))}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-cinza hover:bg-musgo hover:text-gelo"
            >
              Sair
            </button>
          )}
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
    </div>
  );
}

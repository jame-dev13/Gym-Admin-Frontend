import { Link } from "react-router-dom";

const linkClass = "transition-colors duration-200 hover:text-accent";

export const AdministrationFooter = () => (
  <footer className="border-t border-border bg-surface px-4 py-4 text-sm text-text-tertiary">
    <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 sm:flex-row">
      <p>© 2026 Gym Admin · Administration</p>
      <nav
        aria-label="Legal links"
        className="flex flex-wrap justify-center gap-x-4 gap-y-1"
      >
        <Link to="/legal" className={linkClass}>
          Legal
        </Link>
        <Link to="/legal/terms" className={linkClass}>
          Terms
        </Link>
        <Link to="/legal/privacy" className={linkClass}>
          Privacy
        </Link>
        <Link to="/legal/cookies" className={linkClass}>
          Cookies
        </Link>
      </nav>
    </div>
  </footer>
);

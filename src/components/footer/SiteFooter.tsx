import { Dumbbell } from "lucide-react";
import { Link } from "react-router-dom";

const linkClass =
  "text-sm text-text-secondary transition-colors duration-200 hover:text-accent";
const headingClass =
  "text-xs font-bold tracking-widest text-text-tertiary uppercase";

export const SiteFooter = () => (
  <footer className="border-t border-border bg-surface-raised/40">
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <Link
            to="/"
            className="inline-flex w-fit items-center gap-2 text-text-primary transition-colors hover:text-accent"
          >
            <Dumbbell size={22} aria-hidden="true" className="text-accent" />
            <span className="text-lg font-bold tracking-tight">Gym Admin</span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-text-secondary">
            Membership management, subscriptions, and payments for gyms that
            care about their members.
          </p>
          <p className="text-xs text-text-tertiary">
            No tracking cookies. No card data stored.
          </p>
        </div>

        <nav aria-label="Platform links" className="flex flex-col gap-3">
          <p className={headingClass}>Platform</p>
          <a href="/#benefits" className={linkClass}>
            Benefits
          </a>
          <a href="/#pricing" className={linkClass}>
            Memberships
          </a>
          <a href="/#faq" className={linkClass}>
            FAQ
          </a>
        </nav>

        <nav aria-label="Account links" className="flex flex-col gap-3">
          <p className={headingClass}>Account</p>
          <Link to="/auth/login" className={linkClass}>
            Log in
          </Link>
          <Link to="/auth/register" className={linkClass}>
            Create account
          </Link>
          <Link to="/home" className={linkClass}>
            Member area
          </Link>
        </nav>

        <nav aria-label="Legal links" className="flex flex-col gap-3">
          <p className={headingClass}>Legal</p>
          <Link to="/legal" className={linkClass}>
            Legal center
          </Link>
          <Link to="/legal/terms" className={linkClass}>
            Terms &amp; Conditions
          </Link>
          <Link to="/legal/privacy" className={linkClass}>
            Privacy Policy
          </Link>
          <Link to="/legal/cookies" className={linkClass}>
            Cookie Notice
          </Link>
        </nav>
      </div>

      <div className="flex flex-col gap-2 border-t border-border pt-6 text-xs text-text-tertiary sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Gym Admin. All rights reserved.</p>
        <p>Built for gyms. Your data stays with your membership.</p>
      </div>
    </div>
  </footer>
);

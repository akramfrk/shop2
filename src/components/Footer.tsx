import { Link } from "react-router-dom";
import { useStorefront } from "../hooks/useStorefront";
import { ROUTES } from "../routes";

export default function Footer() {
  const { data: store } = useStorefront();
  if (!store) return null;
  return (
    <footer className="mt-16 border-t border-[var(--color-line)] bg-[var(--color-footer)]">
      <div className="page-wrap grid gap-10 py-11 sm:grid-cols-[1.5fr_1fr_1fr] sm:py-14">
        <div>
          <Link to={ROUTES.home} className="inline-flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--color-primary)] font-editorial text-xl text-tone-ffffff">
              {store.brand.name.charAt(0)}
            </span>
            <span className="text-[15px] font-bold tracking-[.19em]">
              {store.brand.name.toUpperCase()}
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-[12px] leading-5 text-[var(--color-muted)]">
            {store.footer.description}
          </p>
          <p className="mt-5 text-[10px] text-[var(--color-muted-soft)]">
            © {new Date().getFullYear()} {store.brand.name}.
          </p>
        </div>
        {store.footer.groups.map((group) => (
          <div key={group.title}>
            <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[var(--color-text-secondary)]">
              {group.title}
            </p>
            <div className="mt-4 flex flex-col gap-3 text-[12px] text-[var(--color-muted)]">
              {group.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[var(--color-primary)]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </footer>
  );
}

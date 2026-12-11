import { Link } from "react-router-dom";
import { useCart, cartCount } from "../store/cart";
import { authClient } from "../auth";
import { useStorefront } from "../hooks/useStorefront";
import { ROUTES } from "../routes";
import UserAvatar from "./UserAvatar";

function BagIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-[19px] w-[19px]"
    >
      <path
        d="M5.5 8.5h13l1 12h-15l1-12Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9 9V6a3 3 0 0 1 6 0v3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
export default function Navbar() {
  const { data: session } = authClient.useSession();
  const { data: store } = useStorefront();
  const items = useCart((state) => state.items);
  const count = cartCount(items);
  return (
    <>
      {store && (
        <div className="flex min-h-8 items-center justify-center bg-[var(--color-primary)] px-4 py-1.5 text-center text-[10px] font-medium tracking-[.13em] text-tone-ffffff sm:text-[11px]">
          {store.announcement}
        </div>
      )}
      <header className="sticky top-0 z-30 border-b border-[var(--color-line)] bg-[var(--color-canvas)]/95 backdrop-blur-md">
        <div className="page-wrap flex h-[76px] items-center justify-between gap-5">
          <Link
            to={ROUTES.home}
            aria-label={store?.brand.name}
            className="group flex shrink-0 items-center gap-2.5"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--color-primary)] font-editorial text-xl text-tone-ffffff transition group-hover:bg-[var(--color-accent)]">
              {store?.brand.name.charAt(0) ?? ""}
            </span>
            {store && (
              <span>
                <span className="block text-[17px] font-bold tracking-[.19em] text-[var(--color-ink)]">
                  {store.brand.name.toUpperCase()}
                </span>
                <span className="-mt-0.5 block text-[8px] font-medium tracking-[.22em] text-[var(--color-muted)]">
                  {store.brand.descriptor.toUpperCase()}
                </span>
              </span>
            )}
          </Link>
          <nav className="hidden items-center gap-8 text-[13px] font-medium md:flex">
            {store?.navigation.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[var(--color-text-secondary)] transition hover:text-[var(--color-accent)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              to={session?.user ? ROUTES.profile : ROUTES.login}
              className="flex items-center gap-2 rounded-full p-2 text-[var(--color-text-secondary)] transition hover:bg-[var(--color-surface-soft)]"
              aria-label={session?.user ? "Your profile" : "Sign in"}
            >
              {session?.user ? (
                <UserAvatar
                  name={session.user.name}
                  image={session.user.image}
                  className="h-8 w-8 text-xs"
                />
              ) : (
                <span className="grid h-8 w-8 place-items-center rounded-full border border-[var(--color-line)] text-xs">
                  ↗
                </span>
              )}
              <span className="hidden text-xs font-medium lg:inline">
                {session?.user ? session.user.name : ""}
              </span>
            </Link>
            <Link
              to={ROUTES.cart}
              className="relative flex h-10 items-center gap-2 rounded-full bg-[var(--color-primary)] px-4 text-tone-ffffff transition hover:bg-[var(--color-primary-dark)]"
              aria-label={`Shopping bag, ${count} items`}
            >
              <BagIcon />
              <span className="hidden text-xs font-semibold sm:inline">
                Bag
              </span>
              <span className="grid h-[19px] min-w-[19px] place-items-center rounded-full bg-[var(--color-accent-soft)] px-1 text-[10px] font-bold text-[var(--color-primary-dark)]">
                {count}
              </span>
            </Link>
          </div>
        </div>
        <nav className="flex items-center justify-center gap-7 border-t border-[var(--color-line-soft)] py-2.5 text-[11px] font-medium md:hidden">
          {store?.navigation.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[var(--color-text-secondary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>
    </>
  );
}

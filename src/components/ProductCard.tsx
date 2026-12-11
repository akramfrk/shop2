import { Link } from "react-router-dom";
import { useCart } from "../store/cart";
import type { Product } from "../types";
import { productImages, productTitle } from "../types";
import { ROUTES } from "../routes";
function StarIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      className="h-3.5 w-3.5"
    >
      <path d="m10 1.7 2.55 5.17 5.7.83-4.12 4.02.97 5.68L10 14.72l-5.1 2.68.97-5.68L1.75 7.7l5.7-.83L10 1.7Z" />
    </svg>
  );
}
export default function ProductCard({
  product,
  currency,
}: {
  product: Product;
  currency: string;
}) {
  const addToCart = useCart((state) => state.addToCart);
  const title = productTitle(product);
  const image = productImages(product)[0] ?? "";
  const outOfStock = product.stock < 1;
  return (
    <article className="group overflow-hidden rounded-[1.1rem] border border-[var(--color-line)] bg-[var(--color-surface)] transition duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <Link
        to={ROUTES.product(product._id)}
        className="relative block overflow-hidden bg-[var(--color-product-bg)] p-5 sm:p-7"
      >
        <div className="absolute left-4 top-4 z-10 rounded-full bg-[var(--color-surface)]/90 px-3 py-1 text-[9px] font-bold uppercase tracking-[.12em] text-[var(--color-muted-strong)]">
          {product.category}
        </div>
        <img
          src={image}
          alt={title}
          className="h-48 w-full object-contain transition duration-500 group-hover:scale-[1.045] sm:h-56"
        />
      </Link>
      <div className="p-4 sm:p-5">
        <div className="flex items-center gap-1 text-[var(--color-rating)]">
          <StarIcon />
          <span className="text-[11px] font-semibold text-[var(--color-text-secondary)]">
            {product.rating?.rate?.toLocaleString() ?? "New"}
          </span>
          <span className="text-[10px] text-[var(--color-muted-soft)]">
            ({product.rating?.count ?? 0})
          </span>
        </div>
        <Link
          to={ROUTES.product(product._id)}
          className="mt-2 block min-h-11 text-[14px] font-semibold leading-5 text-[var(--color-ink)] transition hover:text-[var(--color-accent)]"
        >
          {title}
        </Link>
        <div className="mt-4 flex items-center justify-between border-t border-[var(--color-line-soft)] pt-3.5">
          <span className="text-[17px] font-semibold text-[var(--color-ink)]">
            {new Intl.NumberFormat(undefined, {
              style: "currency",
              currency,
            }).format(product.price)}
          </span>
          <button
            disabled={outOfStock}
            onClick={() => addToCart(product)}
            className="rounded-full border border-[var(--color-primary-border)] px-3.5 py-2 text-[11px] font-semibold text-[var(--color-primary)] transition hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-tone-ffffff disabled:cursor-not-allowed disabled:opacity-50"
          >
            {outOfStock ? "Sold out" : "Add to bag +"}
          </button>
        </div>
        <p className="mt-2 text-[10px] text-[var(--color-muted)]">
          {outOfStock ? "Currently unavailable" : `${product.stock} available`}
        </p>
      </div>
    </article>
  );
}

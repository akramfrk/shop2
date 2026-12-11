import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useProduct } from "../hooks/useProducts";
import { useStorefront } from "../hooks/useStorefront";
import { useCart } from "../store/cart";
import { productImages, productTitle } from "../types";
import { ROUTES } from "../routes";
import { formatCurrency } from "../format";
function CheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4 text-[var(--color-success)]"
      aria-hidden="true"
    >
      <path
        d="m4 10 4 4 8-8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export default function ProductDetail() {
  const { id = "" } = useParams();
  const { data: product, isLoading, error } = useProduct(id);
  const {
    data: store,
    isLoading: storeLoading,
    error: storeError,
  } = useStorefront();
  const addToCart = useCart((state) => state.addToCart);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  if (isLoading || storeLoading)
    return (
      <div className="page-wrap py-16">
        <div className="h-[420px] animate-pulse rounded-3xl bg-[var(--color-surface-muted)]" />
      </div>
    );
  if (error || storeError || !product || !store)
    return (
      <div className="page-wrap py-24 text-center">
        <p className="eyebrow">Product unavailable</p>
        <h1 className="font-editorial mt-3 text-4xl">
          We couldn’t find this product.
        </h1>
        <Link to={ROUTES.home} className="btn-primary mt-6">
          Back to the shop
        </Link>
      </div>
    );
  const title = productTitle(product);
  const images = productImages(product);
  const stock = Math.max(0, product.stock);
  const outOfStock = stock === 0;
  return (
    <div className="page-wrap pb-16 pt-7 sm:pb-20 sm:pt-10">
      <div className="mb-6 flex items-center gap-2 text-[11px] text-[var(--color-muted)]">
        <Link
          to={ROUTES.home}
          className="transition hover:text-[var(--color-primary)]"
        >
          Shop
        </Link>
        <span>/</span>
        <span className="capitalize">{product.category}</span>
        <span>/</span>
        <span className="max-w-[200px] truncate text-[var(--color-text-strong)]">
          {title}
        </span>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
        <div>
          <div className="relative overflow-hidden rounded-[1.5rem] bg-[var(--color-product-bg)] p-8 sm:p-12">
            <span className="absolute left-5 top-5 rounded-full bg-[var(--color-surface)]/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.14em] text-[var(--color-muted-strong)]">
              {product.category}
            </span>
            {images.length > 0 && (
              <img
                src={images[selectedImage] ?? images[0]}
                alt={title}
                className="mx-auto h-[340px] w-full object-contain sm:h-[460px]"
              />
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-3 overflow-x-auto">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  onClick={() => setSelectedImage(index)}
                  aria-label={`Show product image ${index + 1}`}
                  aria-pressed={selectedImage === index}
                  className={`grid h-20 w-20 shrink-0 place-items-center rounded-xl border p-2 transition ${selectedImage === index ? "border-[var(--color-primary)] bg-[var(--color-surface)]" : "border-[var(--color-line)] bg-[var(--color-product-bg)]"}`}
                >
                  <img
                    src={image}
                    alt=""
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-col justify-center py-3 sm:py-6">
          <p className="eyebrow">{store.productBadge}</p>
          <h1 className="font-editorial mt-4 text-[clamp(2.3rem,4vw,3.65rem)] leading-[1.04] text-[var(--color-ink)]">
            {title}
          </h1>
          <div className="mt-4 flex items-center gap-2 text-[12px] text-[var(--color-muted-strong)]">
            <span className="text-[var(--color-rating)]">★★★★★</span>
            <span className="font-semibold">
              {product.rating?.rate?.toLocaleString() ?? "New"}
            </span>
            <span className="text-[var(--color-muted-soft)]">
              ({product.rating?.count ?? 0})
            </span>
          </div>
          <p className="mt-6 text-[14px] leading-7 text-[var(--color-muted-strong)]">
            {product.description}
          </p>
          <div className="mt-7 flex items-end gap-3 border-b border-[var(--color-line)] pb-6">
            <span className="text-[28px] font-semibold tracking-tight text-[var(--color-ink)]">
              {formatCurrency(product.price, store.currency)}
            </span>
            <span className="pb-1 text-[11px] text-[var(--color-muted)]">
              {outOfStock ? "Out of stock" : `${stock} available`}
            </span>
          </div>
          {!outOfStock && (
            <div className="mt-6 flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--color-text-secondary)]">
                Quantity
              </span>
              <div className="flex h-10 items-center rounded-full border border-[var(--color-line)]">
                <button
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  className="grid h-10 w-10 place-items-center text-[var(--color-text-secondary)] disabled:opacity-40"
                >
                  −
                </button>
                <span className="w-8 text-center text-xs font-semibold">
                  {quantity}
                </span>
                <button
                  aria-label="Increase quantity"
                  disabled={quantity >= stock}
                  onClick={() =>
                    setQuantity((value) => Math.min(stock, value + 1))
                  }
                  className="grid h-10 w-10 place-items-center text-[var(--color-text-secondary)] disabled:opacity-40"
                >
                  +
                </button>
              </div>
            </div>
          )}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button
              disabled={outOfStock}
              onClick={() => addToCart(product, quantity)}
              className="btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {outOfStock ? "Sold out" : "Add to bag"}{" "}
              <span aria-hidden="true">+</span>
            </button>
            <Link to={ROUTES.cart} className="btn-secondary flex-1">
              View your bag
            </Link>
          </div>
          <div className="mt-7 grid gap-3 text-[11px] text-[var(--color-text-secondary)]">
            <p className="flex items-center gap-2">
              <CheckIcon /> Product details and availability are current
            </p>
            <p className="flex items-center gap-2">
              <CheckIcon /> Order quantity is limited by available stock
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

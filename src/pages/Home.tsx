import { useMemo, useState } from "react";
import { useProducts } from "../hooks/useProducts";
import { useStorefront } from "../hooks/useStorefront";
import ProductCard from "../components/ProductCard";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
      <path
        d="M3.5 10h13m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export default function Home() {
  const {
    data: products = [],
    isLoading: productsLoading,
    error: productsError,
  } = useProducts();
  const {
    data: store,
    isLoading: storeLoading,
    error: storeError,
  } = useStorefront();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const categories = [
    "all",
    ...new Set(products.map((product) => product.category)),
  ];
  const visible = useMemo(
    () =>
      products
        .filter(
          (product) => category === "all" || product.category === category,
        )
        .filter((product) =>
          (product.title ?? product.name)
            .toLowerCase()
            .includes(search.toLowerCase()),
        )
        .sort((a, b) =>
          sort === "price-asc"
            ? a.price - b.price
            : sort === "price-desc"
              ? b.price - a.price
              : sort === "rating"
                ? (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0)
                : 0,
        ),
    [products, category, search, sort],
  );
  if (storeLoading)
    return (
      <div className="page-wrap py-12">
        <div className="h-[420px] animate-pulse rounded-[1.6rem] bg-[var(--color-surface-muted)]" />
      </div>
    );
  if (storeError || !store)
    return (
      <div className="page-wrap py-24 text-center">
        Store content is unavailable right now.
      </div>
    );
  const collections = store.collections.filter((collection) =>
    categories.includes(collection.category),
  );
  return (
    <>
      <section className="page-wrap pt-7 sm:pt-10">
        <div className="relative grid min-h-[430px] overflow-hidden rounded-[1.6rem] bg-[var(--color-hero)] md:grid-cols-[.93fr_1.07fr] lg:min-h-[490px]">
          <div className="relative z-10 flex flex-col items-start justify-center px-7 py-10 sm:px-12 lg:px-[4.5rem]">
            <span className="eyebrow">{store.hero.eyebrow}</span>
            <h1 className="font-editorial mt-5 max-w-[520px] text-[clamp(3rem,6.2vw,5.15rem)] leading-[.98] text-[var(--color-ink)]">
              {store.hero.title}
            </h1>
            <p className="mt-5 max-w-[370px] text-[14px] leading-6 text-[var(--color-muted)]">
              {store.hero.description}
            </p>
            <a href={store.hero.actionHref} className="btn-primary mt-7">
              {store.hero.actionLabel} <ArrowIcon />
            </a>
          </div>
          <div className="relative min-h-[270px] md:min-h-full">
            <img
              src={store.hero.image}
              alt={store.hero.imageAlt}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-hero)]/55 via-transparent to-transparent md:from-[var(--color-hero)]/35" />
            <div className="absolute bottom-5 right-5 rounded-xl border border-tone-ffffff/60 bg-tone-ffffff/85 px-4 py-3 shadow-card-hover backdrop-blur-sm sm:bottom-8 sm:right-8">
              <p className="eyebrow !text-[9px]">{store.hero.noteTitle}</p>
              <p className="mt-1 text-[12px] font-semibold text-[var(--color-text-strong)]">
                {store.hero.note}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="page-wrap grid gap-5 border-b border-[var(--color-line)] py-7 sm:grid-cols-3 sm:gap-8 sm:py-8">
        {store.benefits.map((perk) => (
          <div key={perk.title} className="flex items-center gap-3.5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--color-primary-soft)] text-lg text-[var(--color-primary)]">
              {perk.icon}
            </span>
            <div>
              <p className="text-[12px] font-semibold text-[var(--color-text-strong)]">
                {perk.title}
              </p>
              <p className="mt-0.5 text-[10px] text-[var(--color-muted)]">
                {perk.copy}
              </p>
            </div>
          </div>
        ))}
      </section>
      <section
        id={store.sections.collections}
        className="page-wrap scroll-mt-32 py-16 sm:py-20"
      >
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">{store.collectionsHeading.eyebrow}</p>
            <h2 className="section-title mt-3">
              {store.collectionsHeading.title}
            </h2>
          </div>
          <a
            href={`#${store.sections.shop}`}
            className="hidden items-center gap-2 pb-1 text-xs font-semibold text-[var(--color-primary)] sm:flex"
          >
            Browse everything <ArrowIcon />
          </a>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-3 sm:gap-5">
          {collections.map((item) => (
            <button
              key={item.category}
              onClick={() => {
                setCategory(item.category);
                document
                  .getElementById(store.sections.shop)
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group relative h-48 overflow-hidden rounded-[1.1rem] text-left sm:h-56"
            >
              <img
                src={item.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[var(--color-image-overlay)] to-transparent" />
              <span className="absolute bottom-5 left-5 right-5 text-tone-ffffff">
                <span className="block text-[20px] font-semibold">
                  {item.title}
                </span>
                <span className="mt-1 block text-[11px] text-tone-ffffff/80">
                  {item.note}
                </span>
              </span>
              <span className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-tone-ffffff/90 text-[var(--color-primary)] transition group-hover:bg-[var(--color-primary)] group-hover:text-tone-ffffff">
                <ArrowIcon />
              </span>
            </button>
          ))}
        </div>
      </section>
      <section
        id={store.sections.shop}
        className="scroll-mt-24 bg-[var(--color-surface-muted)] py-14 sm:py-[4.5rem]"
      >
        <div className="page-wrap">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">{store.productsHeading.eyebrow}</p>
              <h2 className="section-title mt-3">
                {store.productsHeading.title}
              </h2>
              <p className="mt-3 text-[13px] text-[var(--color-muted)]">
                {store.productsHeading.description}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="relative">
                <span className="sr-only">Search products</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]"
                >
                  <circle
                    cx="10.8"
                    cy="10.8"
                    r="6.3"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path
                    d="m15.5 15.5 4 4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search products"
                  className="input-control min-w-[230px] rounded-full py-2.5 pl-10 text-xs"
                />
              </label>
              <label>
                <span className="sr-only">Sort products</span>
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="input-control rounded-full py-2.5 text-xs"
                >
                  {store.sorting.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
          <div className="mt-7 flex gap-2 overflow-x-auto pb-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`shrink-0 rounded-full px-4 py-2 text-[11px] font-semibold capitalize transition ${category === item ? "bg-[var(--color-primary)] text-tone-ffffff" : "border border-[var(--color-line)] bg-tone-ffffff/70 text-[var(--color-text-secondary)] hover:border-[var(--color-primary)]"}`}
              >
                {item === "all" ? "Everything" : item}
              </button>
            ))}
          </div>
          {productsLoading || storeLoading ? (
            <div className="grid gap-4 pt-5 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((item) => (
                <div
                  key={item}
                  className="h-[340px] animate-pulse rounded-[1.1rem] bg-tone-ffffff/70"
                />
              ))}
            </div>
          ) : productsError || storeError ? (
            <div className="mt-6 rounded-2xl border border-[var(--color-error-line)] bg-tone-ffffff p-8 text-center">
              <p className="font-semibold text-[var(--color-error)]">
                Products are unavailable right now.
              </p>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                Please try again shortly.
              </p>
            </div>
          ) : visible.length ? (
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  currency={store.currency}
                />
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl bg-tone-ffffff p-10 text-center">
              <p className="font-editorial text-2xl">
                Nothing on this shelf just yet.
              </p>
              <button
                onClick={() => {
                  setCategory("all");
                  setSearch("");
                }}
                className="mt-3 text-xs font-semibold text-[var(--color-primary)]"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
      <section
        id={store.sections.story}
        className="page-wrap scroll-mt-28 py-16 sm:py-20"
      >
        <div className="grid items-center gap-8 rounded-[1.5rem] bg-[var(--color-primary)] p-7 text-tone-ffffff sm:grid-cols-[1fr_auto] sm:p-12">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[var(--color-accent-soft)]">
              {store.story.eyebrow}
            </p>
            <h2 className="font-editorial mt-3 max-w-2xl text-3xl leading-tight sm:text-4xl">
              {store.story.title}
            </h2>
            <p className="mt-3 max-w-xl text-[13px] leading-6 text-tone-ffffff/70">
              {store.story.description}
            </p>
          </div>
          <span className="hidden h-20 w-20 items-center justify-center rounded-full border border-tone-ffffff/25 font-editorial text-5xl text-[var(--color-accent-soft)] sm:flex">
            {store.brand.name.charAt(0)}
          </span>
        </div>
      </section>
    </>
  );
}

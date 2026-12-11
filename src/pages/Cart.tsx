import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCreateOrder } from "../hooks/useOrders";
import { useCart, cartTotal } from "../store/cart";
import { authClient } from "../auth";
import { ROUTES } from "../routes";
import { useStorefront } from "../hooks/useStorefront";
import { formatCurrency } from "../format";

export default function Cart() {
  const { items, setQty, removeFromCart, clearCart } = useCart();
  const mutation = useCreateOrder();
  const [orderId, setOrderId] = useState("");
  const navigate = useNavigate();
  const { data: session } = authClient.useSession();
  const total = cartTotal(items);
  const { data: store, isLoading: storeLoading } = useStorefront();
  const checkout = async () => {
    if (!session?.user) {
      navigate(ROUTES.login);
      return;
    }
    try {
      const order = await mutation.mutateAsync(items);
      setOrderId(order._id);
      clearCart();
    } catch {
      /* Error is shown in the summary. */
    }
  };
  if (storeLoading || !store) return <div className="page-wrap py-16" />;
  if (orderId)
    return (
      <section className="page-wrap py-16 sm:py-24">
        <div className="surface mx-auto max-w-xl p-8 text-center sm:p-12">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-tone-e5eee5 text-2xl text-tone-426451">
            ✓
          </span>
          <p className="eyebrow mt-6">Order received</p>
          <h1 className="font-editorial mt-3 text-4xl">
            Thank you for shopping with us.
          </h1>
          <p className="mt-3 text-sm text-tone-79827b">
            Your order number is{" "}
            <strong className="text-tone-34443b">#{orderId}</strong>.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to={ROUTES.orders} className="btn-primary">
              View your orders
            </Link>
            <Link to={ROUTES.home} className="btn-secondary">
              Keep browsing
            </Link>
          </div>
        </div>
      </section>
    );
  if (items.length === 0)
    return (
      <section className="page-wrap py-16 sm:py-24">
        <div className="surface mx-auto max-w-xl p-8 text-center sm:p-12">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-tone-eeeee7 text-tone-66766a">
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
              <path
                d="M5.5 8.5h13l1 12h-15l1-12Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M9 9V6a3 3 0 0 1 6 0v3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <p className="eyebrow mt-6">Your bag is taking a little break</p>
          <h1 className="font-editorial mt-3 text-4xl">
            Let’s find something lovely.
          </h1>
          <p className="mt-3 text-sm text-tone-79827b">
            Your next everyday favorite might be waiting in the shop.
          </p>
          <Link to={ROUTES.home} className="btn-primary mt-7">
            Explore the collection
          </Link>
        </div>
      </section>
    );
  return (
    <section className="page-wrap pb-16 pt-10 sm:pb-20 sm:pt-14">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="eyebrow">Almost yours</p>
          <h1 className="section-title mt-2">Your shopping bag.</h1>
        </div>
        <Link
          to={ROUTES.home}
          className="hidden text-xs font-semibold text-tone-426451 hover:underline sm:block"
        >
          ← Keep browsing
        </Link>
      </div>
      <div className="grid items-start gap-7 lg:grid-cols-[1fr_350px]">
        <div className="space-y-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex gap-4 rounded-[1rem] border border-tone-e9e7df bg-tone-ffffff p-3.5 sm:gap-5 sm:p-5"
            >
              <Link
                to={ROUTES.product(item.id)}
                className="grid h-24 w-24 shrink-0 place-items-center rounded-xl bg-tone-f0efe9 p-2 sm:h-32 sm:w-32"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-contain"
                />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col py-1">
                <Link
                  to={ROUTES.product(item.id)}
                  className="line-clamp-2 text-[13px] font-semibold leading-5 text-tone-34443b hover:text-tone-bc7255 sm:text-sm"
                >
                  {item.title}
                </Link>
                <p className="mt-1.5 text-[11px] text-tone-8b948c">
                  {formatCurrency(item.price, store.currency)} each
                </p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="mt-auto w-fit text-[10px] font-semibold text-tone-a16c59 hover:underline"
                >
                  Remove
                </button>
              </div>
              <div className="flex flex-col items-end justify-between py-1">
                <p className="text-sm font-semibold text-tone-34443b">
                  {formatCurrency(item.price * item.qty, store.currency)}
                </p>
                <div className="flex h-8 items-center rounded-full border border-tone-e4e5de">
                  <button
                    aria-label={`Decrease ${item.title} quantity`}
                    onClick={() => setQty(item.id, item.qty - 1)}
                    className="grid h-8 w-8 place-items-center text-tone-5c6c61 hover:text-tone-bc7255"
                  >
                    −
                  </button>
                  <span className="w-6 text-center text-[11px] font-semibold">
                    {item.qty}
                  </span>
                  <button
                    aria-label={`Increase ${item.title} quantity`}
                    disabled={item.qty >= item.stock}
                    onClick={() => setQty(item.id, item.qty + 1)}
                    className="grid h-8 w-8 place-items-center text-tone-5c6c61 hover:text-tone-bc7255"
                  >
                    +
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <aside className="rounded-[1.1rem] border border-tone-e6e5de bg-tone-ffffff p-5 sm:p-6 lg:sticky lg:top-32">
          <p className="text-[15px] font-semibold text-tone-34443b">
            Order summary
          </p>
          <div className="mt-5 space-y-3 border-b border-tone-eeece6 pb-5 text-[12px] text-tone-778078">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-medium text-tone-34443b">
                {formatCurrency(total, store.currency)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="font-medium text-tone-52725c">
                {store.cart.shippingLabel}
              </span>
            </div>
          </div>
          <div className="mt-4 flex justify-between text-sm font-semibold text-tone-34443b">
            <span>Estimated total</span>
            <span>{formatCurrency(total, store.currency)}</span>
          </div>
          <p className="mt-1 text-[10px] text-tone-969d95">
            {store.cart.shippingMessage}
          </p>
          {mutation.isError && (
            <p
              role="alert"
              className="mt-4 rounded-lg bg-tone-fbefec p-3 text-[11px] text-tone-9b4d3a"
            >
              {(mutation.error as Error).message ||
                "Order could not be placed. Please try again."}
            </p>
          )}
          <button
            disabled={mutation.isPending}
            onClick={checkout}
            className="btn-primary mt-6 w-full disabled:cursor-wait disabled:opacity-60"
          >
            {mutation.isPending
              ? "Placing your order…"
              : "Continue to checkout"}{" "}
            <span>→</span>
          </button>
          <p className="mt-4 text-center text-[10px] text-tone-929a92">
            You’ll need to sign in to place your order.
          </p>
        </aside>
      </div>
    </section>
  );
}

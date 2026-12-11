import { Link } from "react-router-dom";
import { useOrders } from "../hooks/useOrders";
import { authClient } from "../auth";
import { ROUTES } from "../routes";
import { useStorefront } from "../hooks/useStorefront";
import { formatCurrency } from "../format";

export default function Orders() {
  const { data: session, isPending: sessionPending } = authClient.useSession();
  const { data: store } = useStorefront();
  const {
    data: orders = [],
    isLoading,
    error,
  } = useOrders(Boolean(session?.user));
  if (sessionPending)
    return (
      <div className="page-wrap py-16">
        <div className="h-56 animate-pulse rounded-2xl bg-tone-e9e8e0" />
      </div>
    );
  if (!session?.user)
    return (
      <section className="page-wrap py-20 text-center">
        <p className="eyebrow">{store?.brand.name}</p>
        <h1 className="font-editorial mt-3 text-4xl">Your orders live here.</h1>
        <p className="mt-3 text-sm text-tone-79827b">
          Sign in and we’ll bring up your order history.
        </p>
        <Link to={ROUTES.login} className="btn-primary mt-6">
          Sign in
        </Link>
      </section>
    );
  return (
    <section className="page-wrap pb-16 pt-10 sm:pb-20 sm:pt-14">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="eyebrow">A little look back</p>
          <h1 className="section-title mt-2">Your orders.</h1>
        </div>
        <Link
          to={ROUTES.home}
          className="hidden text-xs font-semibold text-tone-426451 hover:underline sm:block"
        >
          Shop the collection →
        </Link>
      </div>
      {isLoading ? (
        <div className="space-y-4">
          {[1, 2].map((item) => (
            <div
              key={item}
              className="h-40 animate-pulse rounded-2xl bg-tone-e9e8e0"
            />
          ))}
        </div>
      ) : error ? (
        <div
          role="alert"
          className="rounded-xl border border-tone-ead8d0 bg-tone-ffffff p-6 text-sm text-tone-9b4d3a"
        >
          We couldn’t load your orders just now. Please try again shortly.
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-[1.2rem] border border-tone-e8e6de bg-tone-ffffff px-6 py-12 text-center">
          <span className="text-2xl text-tone-839083">✳</span>
          <h2 className="font-editorial mt-3 text-3xl text-tone-34443b">
            Nothing ordered just yet.
          </h2>
          <p className="mt-2 text-[12px] text-tone-858e86">
            When you find something you love, it’ll show up here.
          </p>
          <Link to={ROUTES.home} className="btn-primary mt-6">
            Explore the shop
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article
              key={order._id}
              className="overflow-hidden rounded-[1.1rem] border border-tone-e8e6de bg-tone-ffffff"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-tone-eeece6 bg-tone-fbfaf7 px-5 py-4 sm:px-6">
                <div>
                  <p className="text-[12px] font-semibold text-tone-34443b">
                    Order #{order._id}
                  </p>
                  <p className="mt-1 text-[10px] text-tone-8b948c">
                    Placed{" "}
                    {new Date(order.createdAt).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <span
                  className="status-pill rounded-full px-3 py-1.5 text-[9px] font-bold capitalize tracking-wide"
                  data-status={order.status}
                >
                  {order.status}
                </span>
              </div>
              <div className="divide-y divide-tone-f0efe9 px-5 sm:px-6">
                {order.items.map((item, index) => (
                  <div
                    key={`${item.productId}-${index}`}
                    className="flex items-center gap-3 py-4"
                  >
                    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-tone-f0efe9 p-1.5">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-[11px] font-semibold text-tone-34443b">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[10px] text-tone-8b948c">
                        Qty {item.quantity} ·{" "}
                        {formatCurrency(item.price, order.currency)} each
                      </p>
                    </div>
                    <p className="text-[11px] font-semibold text-tone-34443b">
                      {formatCurrency(
                        item.price * item.quantity,
                        order.currency,
                      )}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex justify-between border-t border-tone-eeece6 px-5 py-4 text-[11px] sm:px-6">
                <span className="text-tone-7d877e">Order total</span>
                <span className="font-semibold text-tone-34443b">
                  {formatCurrency(order.total, order.currency)}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

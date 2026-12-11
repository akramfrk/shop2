import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authClient } from "../auth";
import UserAvatar from "../components/UserAvatar";
import { ROUTES } from "../routes";
import { useStorefront } from "../hooks/useStorefront";

export default function Profile() {
  const { data: session, isPending } = authClient.useSession();
  const navigate = useNavigate();
  const { data: store } = useStorefront();
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);
  if (isPending)
    return (
      <div className="page-wrap py-16">
        <div className="mx-auto h-64 max-w-3xl animate-pulse rounded-2xl bg-tone-e9e8e0" />
      </div>
    );
  if (!session?.user)
    return (
      <section className="page-wrap py-20 text-center">
        <p className="eyebrow">Your little corner</p>
        <h1 className="font-editorial mt-3 text-4xl">
          Sign in to see your account.
        </h1>
        <Link to={ROUTES.login} className="btn-primary mt-6">
          Sign in
        </Link>
      </section>
    );
  const remove = async () => {
    if (
      !window.confirm(
        "Delete your account and order history? This cannot be undone.",
      )
    )
      return;
    setDeleting(true);
    setDeleteError("");
    try {
      const result = await authClient.deleteUser({});
      if (result.error) throw result.error;
      navigate(ROUTES.home);
    } catch {
      setDeleteError("We couldn’t delete your account. Please try again.");
    } finally {
      setDeleting(false);
    }
  };
  const signOut = async () => {
    await authClient.signOut();
    navigate(ROUTES.home);
  };
  return (
    <section className="page-wrap pb-16 pt-10 sm:pb-20 sm:pt-14">
      <div className="mb-8">
        <p className="eyebrow">{store?.brand.name}</p>
        <h1 className="section-title mt-2">A familiar place.</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-[.78fr_1.22fr]">
        <article className="rounded-[1.2rem] bg-tone-23453a p-6 text-tone-ffffff sm:p-8">
          <UserAvatar
            name={session.user.name}
            image={session.user.image}
            className="h-16 w-16 text-xl"
          />
          <p className="mt-6 text-[10px] font-bold uppercase tracking-[.16em] text-tone-d9ad8f">
            Account details
          </p>
          <h2 className="font-editorial mt-2 text-3xl">
            Hello, {session.user.name.split(" ")[0]}.
          </h2>
          <p className="mt-3 text-[12px] text-tone-ffffff/70">
            {session.user.email}
          </p>
          <button
            onClick={signOut}
            className="mt-7 rounded-full border border-tone-ffffff/30 px-4 py-2.5 text-[11px] font-semibold transition hover:bg-tone-ffffff/10"
          >
            Sign out
          </button>
        </article>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            to={ROUTES.orders}
            className="group rounded-[1.2rem] border border-tone-e8e6de bg-tone-ffffff p-6 transition hover:-translate-y-1 hover:shadow-card-hover sm:p-7"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-tone-e8ede6 text-lg text-tone-426451">
              ↗
            </span>
            <h2 className="mt-5 text-[14px] font-semibold text-tone-34443b">
              Order history
            </h2>
            <p className="mt-2 text-[11px] leading-5 text-tone-858e86">
              Take a look at the things you’ve found with us.
            </p>
            <span className="mt-5 inline-block text-[11px] font-semibold text-tone-426451 group-hover:underline">
              See your orders →
            </span>
          </Link>
          <Link
            to={ROUTES.home}
            className="group rounded-[1.2rem] border border-tone-e8e6de bg-tone-ffffff p-6 transition hover:-translate-y-1 hover:shadow-card-hover sm:p-7"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-tone-f3e8e1 text-lg text-tone-a66c53">
              ✳
            </span>
            <h2 className="mt-5 text-[14px] font-semibold text-tone-34443b">
              Find something new
            </h2>
            <p className="mt-2 text-[11px] leading-5 text-tone-858e86">
              Browse our everyday collection and see what feels right.
            </p>
            <span className="mt-5 inline-block text-[11px] font-semibold text-tone-426451 group-hover:underline">
              Back to the shop →
            </span>
          </Link>
        </div>
      </div>
      <div className="mt-10 border-t border-tone-e8e6de pt-5">
        <button
          disabled={deleting}
          onClick={remove}
          className="text-[10px] text-tone-9a8178 transition hover:text-tone-a34f3e disabled:opacity-50"
        >
          {deleting ? "Deleting account…" : "Delete account"}
        </button>
        {deleteError && (
          <p role="alert" className="mt-2 text-xs text-tone-a34f3e">
            {deleteError}
          </p>
        )}
      </div>
    </section>
  );
}

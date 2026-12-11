import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authClient } from "../auth";
import { useStorefront } from "../hooks/useStorefront";
import { ROUTES } from "../routes";

export default function Login() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const { data: store } = useStorefront();
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const result =
        mode === "login"
          ? await authClient.signIn.email({ email, password })
          : await authClient.signUp.email({ name, email, password });
      if (result.error)
        setError(result.error.message || "We couldn’t complete that request.");
      else navigate(ROUTES.profile);
    } catch {
      setError("We couldn’t reach the shop right now. Please try again.");
    } finally {
      setBusy(false);
    }
  };
  const google = async () => {
    setBusy(true);
    setError("");
    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: new URL(ROUTES.profile, window.location.origin).toString(),
      });
      if (result.error)
        setError(result.error.message || "Google sign in failed.");
    } catch {
      setError("We couldn’t start Google sign in. Please try again.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="page-wrap py-10 sm:py-16">
      <div className="mx-auto grid max-w-[980px] overflow-hidden rounded-[1.5rem] border border-tone-e8e6de bg-tone-ffffff shadow-panel md:grid-cols-2">
        <div className="relative hidden min-h-[570px] overflow-hidden bg-tone-d9d8ca md:block">
          <img
            src={store?.login.image ?? ""}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-tone-18372e/80 via-tone-18372e/10 to-transparent" />
          <div className="absolute bottom-9 left-9 right-9 text-tone-ffffff">
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-tone-e3b494">
              {store?.login.eyebrow}
            </p>
            <p className="font-editorial mt-3 text-4xl leading-tight">
              {store?.login.note}
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-center px-6 py-10 sm:px-10 md:px-12">
          <Link to={ROUTES.home} className="eyebrow w-fit hover:underline">
            ← Back to the shop
          </Link>
          <p className="eyebrow mt-9">{store?.brand.name}</p>
          <h1 className="font-editorial mt-2 text-4xl text-tone-23322d">
            {mode === "login" ? "Good to see you." : "Make yourself at home."}
          </h1>
          <p className="mt-2 text-[12px] text-tone-818a82">
            {mode === "login"
              ? "Sign in to see your orders and saved details."
              : "Create an account for a more personal shop."}
          </p>
          <form onSubmit={submit} className="mt-7 space-y-4">
            {mode === "register" && (
              <label className="block text-[11px] font-semibold text-tone-526158">
                Your name
                <input
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Alex Morgan"
                  className="input-control mt-1.5 text-[13px]"
                />
              </label>
            )}
            <label className="block text-[11px] font-semibold text-tone-526158">
              Email address
              <input
                required
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="input-control mt-1.5 text-[13px]"
              />
            </label>
            <label className="block text-[11px] font-semibold text-tone-526158">
              Password
              <input
                required

                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="input-control mt-1.5 text-[13px]"
              />
            </label>
            {error && (
              <p
                role="alert"
                className="rounded-lg bg-tone-fbefec p-3 text-[11px] text-tone-9b4d3a"
              >
                {error}
              </p>
            )}
            <button
              disabled={busy}
              className="btn-primary w-full disabled:opacity-60"
            >
              {busy
                ? "One moment…"
                : mode === "login"
                  ? "Sign in"
                  : "Create account"}{" "}
              <span>→</span>
            </button>
          </form>
          <div className="my-5 flex items-center gap-3 text-[10px] text-tone-a0a69f">
            <span className="h-px flex-1 bg-tone-eceae4" />
            OR CONTINUE WITH
            <span className="h-px flex-1 bg-tone-eceae4" />
          </div>
          <button
            disabled={busy}
            onClick={google}
            className="flex w-full items-center justify-center gap-2.5 rounded-full border border-tone-dfe2dc py-3 text-[12px] font-semibold text-tone-425249 transition hover:bg-tone-f7f6f1 disabled:opacity-60"
          >
            <span className="font-bold text-tone-4285f4">G</span> Google
          </button>
          <p className="mt-6 text-center text-[11px] text-tone-818a82">
            {mode === "login"
              ? `New to ${store?.brand.name}?`
              : "Already have an account?"}{" "}
            <button
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setError("");
              }}
              className="font-semibold text-tone-426451 hover:underline"
            >
              {mode === "login" ? "Create an account" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}

import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import { ROUTES } from "./routes";
import { useStorefront } from "./hooks/useStorefront";

export default function App() {
  const { data: store } = useStorefront();
  useEffect(() => {
    if (store)
      document.title = `${store.brand.name} · ${store.brand.descriptor}`;
  }, [store]);
  return (
    <>
      <Navbar />
      <main className="min-h-[60vh]">
        <Routes>
          <Route path={ROUTES.home} element={<Home />} />
          <Route path={ROUTES.productPattern} element={<ProductDetail />} />
          <Route path={ROUTES.cart} element={<Cart />} />
          <Route path={ROUTES.login} element={<Login />} />
          <Route path={ROUTES.profile} element={<Profile />} />
          <Route path={ROUTES.orders} element={<Orders />} />
          <Route
            path="*"
            element={
              <div className="page-wrap py-24 text-center">
                <p className="eyebrow">A little detour</p>
                <h1 className="font-editorial mt-3 text-4xl">
                  We can’t find that page.
                </h1>
                <a className="btn-primary mt-6" href={ROUTES.home}>
                  Back to the shop
                </a>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import { MotionConfig } from "motion/react";
import CartDrawer from "./components/cart/CartDrawer";
import { CartProvider } from "./context/CartContext";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import "./styles/app.css";

export function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/images/brand/logo.png" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    // Motion follows the visitor's "reduce motion" setting.
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <Navbar />
        <main>
          <Outlet />
        </main>
        <Footer />
        <CartDrawer />
      </CartProvider>
    </MotionConfig>
  );
}

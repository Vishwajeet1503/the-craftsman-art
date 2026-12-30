import Cart from "../components/cart/Cart";
import { site } from "../config/site";

export function meta() {
  return [{ title: `Your Cart | ${site.name}` }, { name: "robots", content: "noindex" }];
}

export default function CartPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-6 text-5xl">Your Cart</h1>
      <Cart />
    </div>
  );
}

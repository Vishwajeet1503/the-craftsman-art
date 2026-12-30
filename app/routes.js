import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("shop", "routes/shop.jsx"),
  route("product/:id", "routes/product.jsx"),
  route("collections", "routes/collections.jsx"),
  route("collections/:slug", "routes/collection.jsx"),
  route("cart", "routes/cart.jsx"),
  route("customize", "routes/customize.jsx"),
  route("about", "routes/about.jsx"),
  route("contact", "routes/contact.jsx"),
  route("*", "routes/not-found.jsx"),
];

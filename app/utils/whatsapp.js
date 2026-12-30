// Builds WhatsApp "Click to Chat" links: https://wa.me/<number>?text=<message>
import { formatPrice } from "./price.js";

export function whatsappUrl(number, message) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

function itemBlock({ product, models, quantity, subtotal }, index) {
  const isSet = product.type === "set";
  return [
    `Product ${index + 1}:`,
    `- Name: ${product.name}`,
    `- Product ID: ${product.id}`,
    `- Quantity: ${quantity}`,
    ...(isSet
      ? [`- Includes: ${product.covers.length} Covers`, ...product.covers.map((c, i) => `   • ${c.name}, phone: ${models[i]}`)]
      : [`- Phone Model: ${models[0]}`]),
    `- Price: ${formatPrice(product.price)}${quantity > 1 ? " each" : ""}`,
    `- Subtotal: ${formatPrice(subtotal)}`,
  ].join("\n");
}

// Returns null for an empty cart, so an empty order cannot be sent.
export function orderMessage({ items, total }) {
  if (!items.length) return null;
  return [
    "Hello! I would like to place an order.",
    "*ORDER DETAILS*", // single asterisks show as bold in WhatsApp
    ...items.map(itemBlock),
    "----------------------",
    `Total Amount: ${formatPrice(total)}`,
    "I would like to proceed with this order.\nPlease let me know the next steps.",
    "Thank you!",
  ].join("\n\n");
}

export const themes = ["Vintage", "Floral", "Minimal", "Scrapbook", "Aesthetic", "Personalized Photo", "Custom Design", "Other"];

export function customRequestMessage(form, imageCount = 0) {
  const fields = [
    ["Name", form.name],
    ["WhatsApp Number", form.phone],
    ["Phone Brand", form.brand],
    ["Phone Model", form.model],
    ["Design Theme", form.theme],
    ["Colour Palette", form.colors],
    ["Custom Text or Quote", form.quote],
    ["Additional Instructions", form.notes],
  ];
  return [
    "Hello! I would like a personalized phone cover.",
    "*CUSTOMIZATION REQUEST*",
    fields.filter(([, value]) => value?.trim()).map(([label, value]) => `- ${label}: ${value.trim()}`).join("\n"),
    ...(imageCount ? [`I will attach my ${imageCount} reference image${imageCount > 1 ? "s" : ""} in this chat.`] : []),
    "Please let me know the price and the next steps.\nThank you!",
  ].join("\n\n");
}

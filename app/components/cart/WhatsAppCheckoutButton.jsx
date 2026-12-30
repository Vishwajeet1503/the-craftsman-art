import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { site } from "../../config/site";
import { useCart } from "../../context/CartContext";
import { orderMessage, whatsappUrl } from "../../utils/whatsapp";

export default function WhatsAppCheckoutButton() {
  const cart = useCart();
  const [opened, setOpened] = useState(false);
  const message = orderMessage(cart);
  if (!message) return null;

  return (
    <div className="mt-4">
      {/* A real link works on phones and desktops and is not blocked like a pop-up. */}
      <a className="btn btn-primary w-full gap-2" href={whatsappUrl(site.whatsappNumber, message)} target="_blank" rel="noopener noreferrer" onClick={() => setOpened(true)}>
        <MessageCircle size={18} aria-hidden="true" /> Place Order on WhatsApp
      </a>
      <p className="mt-2 text-center text-xs" role="status">
        {opened
          ? "Your order is not sent yet. Press Send in WhatsApp. Your cart is still saved here."
          : "WhatsApp opens with your order written out. Check it, then press Send."}
      </p>
    </div>
  );
}

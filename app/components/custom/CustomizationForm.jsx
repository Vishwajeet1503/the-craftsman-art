import { useState } from "react";
import { site } from "../../config/site";
import { customRequestMessage, themes, whatsappUrl } from "../../utils/whatsapp";
import Field from "./Field";
import ReferenceImages from "./ReferenceImages";

const empty = { name: "", phone: "", brand: "", model: "", theme: "", colors: "", quote: "", notes: "" };

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Please enter your name.";
  const digits = form.phone.replace(/\D/g, "").length;
  if (digits < 10 || digits > 13) errors.phone = "Please enter a valid WhatsApp number.";
  if (!form.brand.trim()) errors.brand = "Please enter your phone brand.";
  if (!form.model.trim()) errors.model = "Please enter your phone model.";
  if (!form.theme) errors.theme = "Please choose a theme.";
  return errors;
}

export default function CustomizationForm() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [images, setImages] = useState([]);
  const [url, setUrl] = useState("");

  const change = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setUrl(""); // the old link no longer matches the form
  };
  const changeImages = (files) => {
    setImages(files);
    setUrl("");
  };
  const field = (name) => ({ name, value: form[name], error: errors[name], onChange: change });

  const submit = (event) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) return event.target.elements[firstError].focus();
    const link = whatsappUrl(site.whatsappNumber, customRequestMessage(form, images.length));
    setUrl(link);
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={submit} noValidate className="frame space-y-5 bg-white/70 p-5 sm:p-8">
      <Field label="Your name" autoComplete="name" maxLength={60} {...field("name")} />
      <Field label="Your WhatsApp number" type="tel" autoComplete="tel" maxLength={20} {...field("phone")} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone brand" placeholder="e.g. Samsung" maxLength={40} {...field("brand")} />
        <Field label="Phone model" placeholder="e.g. Galaxy S24" maxLength={50} {...field("model")} />
      </div>
      <Field label="Design theme" as="select" {...field("theme")}>
        <option value="">Choose a theme</option>
        {themes.map((t) => <option key={t}>{t}</option>)}
      </Field>
      <Field label="Colour palette" optional placeholder="e.g. lilac and cream" maxLength={80} {...field("colors")} />
      <Field label="Custom text or quote" optional maxLength={150} {...field("quote")} />
      <Field label="Additional instructions" optional as="textarea" rows={4} maxLength={600} {...field("notes")} />
      <ReferenceImages files={images} onChange={changeImages} />
      <button type="submit" className="btn btn-primary w-full">Send Customization Request</button>
      {url && (
        <p role="status" className="text-center text-sm">
          Not sent yet. Press Send in WhatsApp{images.length > 0 && " and attach your images"}.{" "}
          <a href={url} target="_blank" rel="noopener noreferrer" className="underline">WhatsApp did not open?</a>
        </p>
      )}
    </form>
  );
}

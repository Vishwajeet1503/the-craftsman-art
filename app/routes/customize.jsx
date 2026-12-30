import CustomizationForm from "../components/custom/CustomizationForm";
import { site } from "../config/site";

export function meta() {
  return [
    { title: `Create Your Own Cover | ${site.name}` },
    { name: "description", content: "Request a handmade phone cover with your own photos, colours and words." },
  ];
}

export default function Customize() {
  return (
    <div className="paper px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-center text-5xl">Create Your Own Cover</h1>
        <p className="mt-3 mb-8 text-center">Tell us your idea and we will craft it by hand.</p>
        <CustomizationForm />
      </div>
    </div>
  );
}

export default function EmptyState({ title, message, children }) {
  return (
    <div className="frame mx-auto max-w-md p-8 text-center">
      <p className="font-serif text-2xl">{title}</p>
      <p className="mt-2 text-sm">{message}</p>
      <div className="mt-5 flex justify-center">{children}</div>
    </div>
  );
}

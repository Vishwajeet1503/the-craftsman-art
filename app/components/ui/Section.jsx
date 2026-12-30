// A page section that fades up when it scrolls into view.
export default function Section({ title, intro, className = "", children }) {
  return (
    <section className={`px-4 py-16 ${className}`}>
      <div className="reveal mx-auto max-w-6xl">
        <h2 className="text-center text-4xl">{title}</h2>
        {intro && <p className="mx-auto mt-3 max-w-xl text-center">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

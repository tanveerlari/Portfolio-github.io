export default function StackWrapper({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative section-pad py-16 md:py-24 border-0 outline-none ${className}`}
      style={{ marginTop: "-1px" }} // sections ke beech 1px gap seal karta hai
    >
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  );
}
export default function SectionHeading({ title, text }) {
  return (
    <div className="mb-10 max-w-xl">
      <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
      <p className="mt-3 opacity-75">{text}</p>
    </div>
  );
}

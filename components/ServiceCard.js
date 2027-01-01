export default function ServiceCard({ title, text, icon: Icon, tone }) {
  return (
    <article className={`flex min-h-64 flex-col justify-between gap-8 p-8 ${tone}`}>
      <Icon className="size-10" aria-hidden="true" />
      <div>
        <h3 className="text-2xl font-extrabold">{title}</h3>
        <p className="mt-2 max-w-sm">{text}</p>
      </div>
    </article>
  );
}

import SectionHeading from "./SectionHeading";

const steps = [
  { title: "Talk", text: "You tell us about your business and goals." },
  { title: "Design", text: "We share ideas and screens for your feedback." },
  { title: "Build", text: "We develop and test your website or campaign." },
  { title: "Launch", text: "We go live and help you improve it." },
];

export default function Process() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading title="How we work" text="Four steps from first call to launch." />
      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title} className="border-t-4 border-accent pt-4">
            <h3 className="text-xl font-bold">{i + 1}. {step.title}</h3>
            <p className="mt-2 opacity-75">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

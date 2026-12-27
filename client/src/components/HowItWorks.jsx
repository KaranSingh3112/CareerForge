const steps = [
  { title: "Upload your resume", description: "Add it as a PDF or DOCX file." },
  { title: "Choose your role", description: "Tell us the job you're aiming for." },
  { title: "Get your roadmap", description: "See what to learn, in order." },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="mt-16">
      <h2 className="text-center text-3xl font-bold">How it works</h2>

      <ol className="mt-8 grid gap-6 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-xl bg-surface p-6 shadow-sm">
            <span className="text-2xl font-bold text-accent">{index + 1}</span>
            <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
            <p className="mt-2 text-muted">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default HowItWorks;
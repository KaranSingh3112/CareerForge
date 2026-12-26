function FeatureCard({ title, description }) {
  return (
    <article className="rounded-xl border border-accent/15 bg-surface p-6 shadow-sm transition hover:border-accent hover:shadow-md">
      <h2 className="text-lg font-semibold text-accent">{title}</h2>
      <p className="mt-2 text-muted">{description}</p>
    </article>
  );
}

export default FeatureCard;
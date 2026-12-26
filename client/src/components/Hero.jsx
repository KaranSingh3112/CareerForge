function Hero() {
  return (
    <section className="py-12 text-center">
      <p className="font-semibold text-accent">
        Build your skills. Shape your career.
      </p>
      <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold md:text-6xl">
        Turn your resume into a career roadmap
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
        CareerForge is being built to compare your resume with your target role
        and show you what to learn next.
      </p>
      <a
        href="#features"
        className="mt-8 inline-block rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:opacity-90"
      >
        Explore features
      </a>
    </section>
  );
}

export default Hero;
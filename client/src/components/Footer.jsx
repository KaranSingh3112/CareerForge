function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-accent/15 bg-surface px-6 py-8 text-center text-muted">
      <p>© {year} CareerForge. Build your skills. Shape your career.</p>
    </footer>
  );
}

export default Footer;
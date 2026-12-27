import { Link } from "react-router";

function RegisterPage() {
  return (
    <main className="px-6 py-16 text-center">
      <h1 className="text-3xl font-bold">Create your account</h1>
      <p className="mt-4 text-muted">The registration form comes soon.</p>
      <Link to="/login" className="mt-4 block text-accent">I already have an account</Link>
      <Link to="/" className="mt-2 block text-accent">Back to home</Link>
    </main>
  );
}

export default RegisterPage;
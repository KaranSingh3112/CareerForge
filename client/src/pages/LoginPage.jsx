import { useState } from "react";
import FormField from "../components/FormField.jsx";
import { loginUSer } from "../services/authService.js";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.js";
import GoogleButton from "../components/GoogleButton.jsx";


function LoginPage() {
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { setUser } = useAuth();

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setMessage("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const newErrors = {};
    if (!values.email.trim()) newErrors.email = "Enter your email.";
    if (!values.password) newErrors.password = "Enter your password.";
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {
      const { data } = await loginUSer(values);
      setUser(data.user);
      navigate("/dashboard");
    } catch (error) {
      setMessage(error.response?.data?.message ?? "Cannot reach the server.");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 sm:py-16">
      <form
        noValidate
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl bg-surface p-6 shadow-md sm:p-8"
      >
        <h1 className="text-3xl font-bold">Log in</h1>

        <FormField label="Email" name="email" type="email" autoComplete="email"
          value={values.email} error={errors.email} onChange={handleChange} />
        <FormField label="Password" name="password" type="password"
          autoComplete="current-password" value={values.password}
          error={errors.password} onChange={handleChange} />

        <button type="submit" className="mt-6 w-full rounded-lg bg-accent py-3 font-semibold text-white">
          Log in
        </button>
        <GoogleButton />

        {message && <p role="status" className="mt-4">{message}</p>}

        <Link to="/register" className="mt-4 block text-center text-accent">
          Create an account
        </Link>
        <Link to="/" className="mt-2 block text-center text-accent">
          Back to home
        </Link>
      </form>
    </main>
  );
}

export default LoginPage;
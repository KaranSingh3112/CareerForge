import { useState } from "react";
import { Link } from "react-router";
import FormField from "../components/FormField.jsx";

const MIN_PASSWORD_LENGTH = 8;

function validate(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = "Enter a valid email.";
  if (values.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}

function RegisterPage() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    setIsValid(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validate(values);
    setErrors(newErrors);
    setIsValid(Object.keys(newErrors).length === 0);
  }

  return (
    <main className="px-6 py-16">
      <form
        noValidate
        onSubmit={handleSubmit}
        className="mx-auto max-w-md rounded-2xl bg-surface p-8 shadow-md"
      >
        <h1 className="text-3xl font-bold">Create your account</h1>

        <FormField label="Name" name="name" autoComplete="name"
          value={values.name} error={errors.name} onChange={handleChange} />
        <FormField label="Email" name="email" type="email" autoComplete="email"
          value={values.email} error={errors.email} onChange={handleChange} />
        <FormField label="Password" name="password" type="password" autoComplete="new-password"
          value={values.password} error={errors.password} onChange={handleChange} />
        <FormField label="Confirm password" name="confirmPassword" type="password"
          autoComplete="new-password" value={values.confirmPassword}
          error={errors.confirmPassword} onChange={handleChange} />

        <button type="submit" className="mt-6 w-full rounded-lg bg-accent py-3 font-semibold text-white">
          Register
        </button>

        {isValid && (
          <p role="status" className="mt-4">
            Your details look valid. No account has been created yet.
          </p>
        )}

        <Link to="/login" className="mt-4 block text-center text-accent">
          I already have an account
        </Link>
      </form>
    </main>
  );
}

export default RegisterPage;
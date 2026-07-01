import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

const NAME_MIN = 5;
const NAME_MAX = 24;
const PASSWORD_MIN = 12;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_LETTER_NUMBER_REGEX = /^(?=.*[A-Za-z])(?=.*\d).+$/;

function validateField(field, value, formValues) {
  switch (field) {
    case "name": {
      const trimmed = value.trim();
      if (!trimmed) return "Name is required";
      if (trimmed.length < NAME_MIN || trimmed.length > NAME_MAX) {
        return `Name must be between ${NAME_MIN} and ${NAME_MAX} characters`;
      }
      return "";
    }
    case "email": {
      const trimmed = value.trim();
      if (!trimmed) return "Email is required";
      if (!EMAIL_REGEX.test(trimmed)) return "Enter a valid email address";
      return "";
    }
    case "password": {
      if (!value) return "Password is required";
      if (value.length < PASSWORD_MIN) {
        return `Password must be at least ${PASSWORD_MIN} characters`;
      }
      if (!PASSWORD_LETTER_NUMBER_REGEX.test(value)) {
        return "Password must contain at least one letter and one number";
      }
      return "";
    }
    case "confirmPassword": {
      if (!value) return "Please confirm your password";
      if (value !== formValues.password) return "Passwords do not match";
      return "";
    }
    default:
      return "";
  }
}

export default function Register() {
  const navigate = useNavigate();
  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...formValues, [name]: value };
    setFormValues(updated);
    setServerError("");

    // Live-validate this field (and confirmPassword if password changes)
    setFieldErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value, updated),
      ...(name === "password"
        ? { confirmPassword: validateField("confirmPassword", updated.confirmPassword, updated) }
        : {}),
    }));
  };

  const validateAll = () => {
    const errors = {};
    Object.keys(formValues).forEach((field) => {
      const err = validateField(field, formValues[field], formValues);
      if (err) errors[field] = err;
    });
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    setSuccessMessage("");

    if (!validateAll()) {
      return; // UI blocks obvious errors before hitting the API
    }

    setSubmitting(true);
    try {
      await registerUser({
        name: formValues.name.trim(),
        email: formValues.email.trim(),
        password: formValues.password,
        confirmPassword: formValues.confirmPassword,
      });

      setSuccessMessage("Registration successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      const status = err.response?.status;
      const message = err.response?.data?.message;

      if (status === 409) {
        setServerError(message || "An account with this email already exists");
      } else if (status === 400) {
        setServerError(message || "Please check the form for errors");
      } else if (status === 429) {
        setServerError(message || "Too many attempts. Please try again later.");
      } else {
        setServerError("Something went wrong. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <form className="mx-auto w-full max-w-md rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]" onSubmit={handleSubmit} noValidate>
        <h1 className="text-2xl font-semibold text-slate-900">Create Account</h1>

        {serverError && (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
            {serverError}
          </div>
        )}
        {successMessage && (
          <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700" role="status">
            {successMessage}
          </div>
        )}

        <div className="mt-8 space-y-4">
          <label className="block text-sm font-semibold text-slate-700" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formValues.name}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby="name-error"
            className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          />
          {fieldErrors.name && (
            <span id="name-error" className="text-sm text-red-600">
              {fieldErrors.name}
            </span>
          )}
        </div>

        <div className="mt-4 space-y-4">
          <label className="block text-sm font-semibold text-slate-700" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formValues.email}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby="email-error"
            className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          />
          {fieldErrors.email && (
            <span id="email-error" className="text-sm text-red-600">
              {fieldErrors.email}
            </span>
          )}
        </div>

        <div className="mt-4 space-y-4">
          <label className="block text-sm font-semibold text-slate-700" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            value={formValues.password}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.password)}
            aria-describedby="password-error"
            className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          />
          {fieldErrors.password && (
            <span id="password-error" className="text-sm text-red-600">
              {fieldErrors.password}
            </span>
          )}
        </div>

        <div className="mt-4 space-y-4">
          <label className="block text-sm font-semibold text-slate-700" htmlFor="confirmPassword">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            value={formValues.confirmPassword}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.confirmPassword)}
            aria-describedby="confirmPassword-error"
            className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          />
          {fieldErrors.confirmPassword && (
            <span id="confirmPassword-error" className="text-sm text-red-600">
              {fieldErrors.confirmPassword}
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-6 w-full rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {submitting ? "Registering..." : "Register"}
        </button>

        <p className="mt-5 text-center text-sm text-slate-600">
          Already have an account? <Link className="font-semibold text-indigo-600 hover:text-indigo-700" to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

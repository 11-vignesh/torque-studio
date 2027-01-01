"use client";
import { useEffect, useState } from "react";

const empty = { name: "", email: "", message: "" };

function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email, like name@example.com.";
  if (message.trim().length < 10) errors.message = "Write at least 10 characters.";
  return errors;
}

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "message", label: "Message" },
];

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const prefill = (e) => {
      setValues((v) => ({ ...v, message: e.detail }));
      setSent(false);
    };
    window.addEventListener("prefill", prefill);
    return () => window.removeEventListener("prefill", prefill);
  }, []);

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
    setSent(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      setSent(true);
      setValues(empty);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {fields.map(({ name, label, ...rest }) => {
        const Field = name === "message" ? "textarea" : "input";
        return (
          <div key={name}>
            <label htmlFor={name} className="mb-1 block font-bold">{label}</label>
            <Field id={name} name={name} value={values[name]} onChange={handleChange}
              rows={name === "message" ? 5 : undefined} {...rest}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `${name}-error` : undefined}
              className="w-full rounded-xl border border-fg/25 bg-card px-4 py-3" />
            {errors[name] && <p id={`${name}-error`} className="mt-1 text-sm text-accent dark:text-signal">{errors[name]}</p>}
          </div>
        );
      })}
      <button type="submit" className="rounded-full bg-accent px-8 py-3 font-bold text-white transition hover:scale-105">Send message</button>
      <p role="status" className="font-bold">{sent && "Thanks! Your message passed validation. (Demo: nothing is sent.)"}</p>
    </form>
  );
}

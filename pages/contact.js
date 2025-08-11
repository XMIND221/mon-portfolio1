import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Merci, ${form.name} ! Message reçu.`);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Contactez-moi</h1>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Nom"
          required
          style={{ display: "block", marginBottom: 10, width: "300px" }}
        />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          required
          style={{ display: "block", marginBottom: 10, width: "300px" }}
        />
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Message"
          required
          style={{ display: "block", marginBottom: 10, width: "300px", height: "100px" }}
        />
        <button type="submit">Envoyer</button>
      </form>
    </div>
  );
}

// src/components/StoreForm.jsx
import React, { useState } from "react";

export default function StoreForm({ onSave }) {
  const [form, setForm] = useState({ name: "", region: "", city: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.region || !form.city) return;
    onSave(form);
    setForm({ name: "", region: "", city: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-3">
      <h2 className="subtitle">Cadastrar Loja</h2>
      <div className="grid">
        <div>
          <label className="label">Nome</label>
          <input
            className="input"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label className="label">Região</label>
          <input
            className="input"
            name="region"
            value={form.region}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label className="label">Cidade</label>
          <input
            className="input"
            name="city"
            value={form.city}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      <button className="btn btn-primary" type="submit">
        Salvar
      </button>
    </form>
  );
}

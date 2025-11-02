// src/components/ActionForm.jsx
import React, { useState } from "react";

export default function ActionForm({ onSave }) {
  const [form, setForm] = useState({ name: "", points: 0 });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) return;
    onSave({ ...form, points: Number(form.points) });
    setForm({ name: "", points: 0 });
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-3">
      <h2 className="subtitle">Cadastrar Ação</h2>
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
          <label className="label">Pontos</label>
          <input
            className="input"
            type="number"
            name="points"
            value={form.points}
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

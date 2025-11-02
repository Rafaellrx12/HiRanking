// src/components/Header.jsx
import React from "react";

export default function Header({ user, onLogout }) {
  return (
    <header className="between card">
      <div>
        <h1 className="title">Hi Rank</h1>
        <p className="muted">Bem-vindo, {user?.email}</p>
      </div>
      <button onClick={onLogout} className="btn btn-danger">
        Sair
      </button>
    </header>
  );
}

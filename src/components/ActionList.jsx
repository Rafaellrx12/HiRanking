// src/components/ActionList.jsx
import React from "react";

export default function ActionList({ actions, onDelete }) {
  return (
    <div className="card table-wrap">
      <h2 className="subtitle">Ações</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Pontos</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {actions.map((a) => (
            <tr key={a.id}>
              <td>{a.name}</td>
              <td>{a.points}</td>
              <td>
                <button
                  onClick={() => onDelete(a.id)}
                  className="btn btn-danger sm"
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

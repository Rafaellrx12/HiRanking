// src/components/StoreList.jsx
import React from "react";

export default function StoreList({ stores, onDelete, onEdit, onSelect }) {
  return (
    <div className="card table-wrap">
      <h2 className="subtitle">Lojas</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Região</th>
            <th>Cidade</th>
            <th>Pontos</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {stores.map((store) => (
            <tr key={store.id}>
              <td>{store.name}</td>
              <td>{store.region}</td>
              <td>{store.city}</td>
              <td>{store.points ?? 0}</td>
              <td className="nowrap">
                <button
                  onClick={() => onSelect(store)}
                  className="btn btn-ghost sm"
                >
                  Selecionar
                </button>
                <button
                  onClick={() => onDelete(store.id)}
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

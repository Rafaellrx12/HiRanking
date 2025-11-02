import React, { useState } from "react";

export default function PointsForm({ stores, onApply }) { // <-- aqui troquei onAddPoints por onApply
  const [selectedStore, setSelectedStore] = useState("");
  const [points, setPoints] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedStore || !points) return;

    const value = Number(points);
    if (isNaN(value)) return;

    onApply(selectedStore, value); // <-- chama a função correta
    setPoints("");
    setSelectedStore("");
  };

  return (
    <div className="card">
      <h2>Lançar Pontuação Manual</h2>
      <form onSubmit={handleSubmit}>
        <select
          value={selectedStore}
          onChange={(e) => setSelectedStore(e.target.value)}
        >
          <option value="">Selecione uma loja</option>
          {stores.map((store) => (
            <option key={store.id} value={store.id}>
              {store.name}
            </option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Pontuação"
          value={points}
          onChange={(e) => setPoints(e.target.value)}
        />
        <button type="submit">Lançar</button>
      </form>
    </div>
  );
}

// src/components/StoreSelector.jsx
import React from "react";

const StoreSelector = ({ stores, selectedStore, setSelectedStore }) => {
  return (
    <div className="w-full">
      <label
        htmlFor="store"
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        Loja
      </label>

      <select
        id="store"
        name="store"
        value={selectedStore}
        onChange={(e) => setSelectedStore(e.target.value)}
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-800 text-base leading-normal align-middle focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
      >
        <option value="">Selecione a loja</option>
        {stores.map((store) => (
          <option
            key={store.id}
            value={store.id}
            className="text-gray-800 not-italic align-middle leading-tight"
          >
            {store.code} – {store.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default StoreSelector;

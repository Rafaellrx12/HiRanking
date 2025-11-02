// src/components/StoreImport.jsx
import React from "react";
import * as XLSX from "xlsx";

export default function StoreImport({ onImport }) {
  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = new Uint8Array(evt.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(sheet);
      onImport(rows);
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <div className="card">
      <h2 className="subtitle">Importar Lojas</h2>
      <input type="file" accept=".xlsx,.csv" onChange={handleImport} />
    </div>
  );
}

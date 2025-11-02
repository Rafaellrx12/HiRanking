// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
  writeBatch,
  increment,
  serverTimestamp,
} from "firebase/firestore";
import Header from "../components/Header.jsx";
import StoreForm from "../components/StoreForm.jsx";
import StoreList from "../components/StoreList.jsx";
import ActionForm from "../components/ActionForm.jsx";
import ActionList from "../components/ActionList.jsx";
import RankingTable from "../components/RankingTable.jsx";
import StoreImport from "../components/StoreImport.jsx";
import PointsForm from "../components/PointsForm.jsx";

export default function Dashboard({ user, onLogout, darkMode, setDarkMode }) {
  const db = getFirestore();
  const [stores, setStores] = useState([]);
  const [actions, setActions] = useState([]);
  const [selectedStore, setSelectedStore] = useState(null);

  // ======= Firestore sync =======
  useEffect(() => {
    let unsubStores = () => {};
    let unsubActions = () => {};

    try {
      unsubStores = onSnapshot(
        collection(db, "stores"),
        (snap) => {
          const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
          setStores(data);
          console.log("Stores updated:", data);
        },
        (error) => console.error("Erro ao carregar stores:", error)
      );

      unsubActions = onSnapshot(
        collection(db, "actions"),
        (snap) => {
          const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
          setActions(data);
          console.log("Actions updated:", data);
        },
        (error) => console.error("Erro ao carregar actions:", error)
      );
    } catch (err) {
      console.error("Erro no useEffect do Dashboard:", err);
    }

    return () => {
      unsubStores();
      unsubActions();
    };
  }, [db]);

  // ======= CRUD Functions =======
  const createStore = async (data) => {
    try {
      await addDoc(collection(db, "stores"), {
        ...data,
        createdAt: serverTimestamp(),
        points: 0,
      });
    } catch (err) {
      console.error("Erro ao criar store:", err);
    }
  };

  const updateStore = async (id, data) => {
    try {
      await updateDoc(doc(db, "stores", id), data);
    } catch (err) {
      console.error("Erro ao atualizar store:", err);
    }
  };

  const deleteStore = async (id) => {
    try {
      await deleteDoc(doc(db, "stores", id));
    } catch (err) {
      console.error("Erro ao deletar store:", err);
    }
  };

  const createAction = async (data) => {
    try {
      await addDoc(collection(db, "actions"), {
        ...data,
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      console.error("Erro ao criar action:", err);
    }
  };

  const deleteAction = async (id) => {
    try {
      await deleteDoc(doc(db, "actions", id));
    } catch (err) {
      console.error("Erro ao deletar action:", err);
    }
  };

  const applyActionToStore = async (storeId, points) => {
    try {
      await updateDoc(doc(db, "stores", storeId), {
        points: increment(points),
      });
    } catch (err) {
      console.error("Erro ao aplicar action:", err);
    }
  };

  const applyManualPoints = async (storeId, value) => {
  try {
    setStores((prev) =>
      prev.map((s) =>
        s.id === storeId ? { ...s, points: s.points + value } : s
      )
    );
    await updateDoc(doc(db, "stores", storeId), { points: increment(value) });
  } catch (err) {
    console.error("Erro ao aplicar pontos manuais:", err);
    setError("Não foi possível aplicar os pontos");
  }
};


  // ======= Import (via XLSX/CSV) =======
  const importStores = async (batchData) => {
    if (!Array.isArray(batchData)) return;
    try {
      const batch = writeBatch(db);
      batchData.forEach((store) => {
        const ref = doc(collection(db, "stores"));
        batch.set(ref, { ...store, createdAt: serverTimestamp(), points: 0 });
      });
      await batch.commit();
      console.log("Stores importadas com sucesso!");
    } catch (err) {
      console.error("Erro ao importar stores:", err);
    }
  };

  return (
    <div className="page">
      <div className="container">
        <Header user={user} onLogout={onLogout} darkMode={darkMode} setDarkMode={setDarkMode} />

        <StoreImport onImport={importStores} />

        <StoreForm onSave={createStore} />

        <StoreList
          stores={stores || []}
          onDelete={deleteStore}
          onEdit={updateStore}
          onSelect={setSelectedStore}
        />

        <ActionForm onSave={createAction} />

        <ActionList actions={actions || []} onDelete={deleteAction} />

        <PointsForm stores={stores || []} onApply={applyManualPoints} />


        <RankingTable stores={stores || []} />
      </div>
    </div>
  );
}

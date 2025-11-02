import React, { useEffect, useState } from "react";
import { initializeApp, getApps } from "firebase/app";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";

// ⚙️ Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCpY543yXNQLh033es_CvexTILYRr16rls",
  authDomain: "hi-ranking-e026c.firebaseapp.com",
  projectId: "hi-ranking-e026c",
  storageBucket: "hi-ranking-e026c.firebasestorage.app",
  messagingSenderId: "1001637865225",
  appId: "1:1001637865225:web:49c8de7ebe8ebd33da95d8",
  measurementId: "G-H6JFZKX4HC",
};

// 🔥 Inicializa Firebase apenas uma vez
if (!getApps().length) {
  initializeApp(firebaseConfig);
}

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // estado para aguardar Firebase
  const [darkMode, setDarkMode] = useState(true);
  const auth = getAuth();

  // Observa mudanças de autenticação
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        // Comentado para sempre iniciar na tela de login
        // setUser(currentUser);
        setLoading(false);
      },
      (error) => {
        console.error("Erro ao verificar autenticação:", error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, [auth]);

  const handleLogin = (loggedUser) => {
    setUser(loggedUser);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error("Erro ao deslogar:", error);
    }
  };

  // Alterna modo escuro/claro
  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  // Enquanto verifica o estado do Firebase
  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px", color: "#555" }}>
        Carregando...
      </div>
    );
  }

  // Sempre inicia na tela de login se user ainda não estiver logado
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Dashboard
      user={user}
      onLogout={handleLogout}
      darkMode={darkMode}
      setDarkMode={setDarkMode}
    />
  );
}

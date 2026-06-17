import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api.js';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const salvo = localStorage.getItem('usuarioLogado');
    if (salvo) {
      setUsuario(JSON.parse(salvo));
    }
    setCarregando(false);
  }, []);

  async function login(email, senha) {
    const resposta = await api.get(`/usuarios?email=${email}&senha=${senha}`);
    const encontrado = resposta.data[0];

    if (!encontrado) {
      throw new Error('E-mail ou senha inválidos.');
    }

    setUsuario(encontrado);
    localStorage.setItem('usuarioLogado', JSON.stringify(encontrado));
    return encontrado;
  }

  function logout() {
    setUsuario(null);
    localStorage.removeItem('usuarioLogado');
  }

  function atualizarUsuario(novoUsuario) {
    setUsuario(novoUsuario);
    localStorage.setItem('usuarioLogado', JSON.stringify(novoUsuario));
  }

  return (
    <AuthContext.Provider value={{ usuario, login, logout, atualizarUsuario, carregando }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

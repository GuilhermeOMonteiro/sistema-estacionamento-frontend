// Arquivo: src/pages/LoginPage.jsx

import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Hook para redirecionamento
import axios from 'axios';

// Estilos (mantidos por simplicidade)
const pageStyle = { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh' };
const formStyle = { display: 'flex', flexDirection: 'column', gap: '15px', padding: '30px', width: '300px', border: '1px solid #ccc', borderRadius: '8px', background: 'white', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' };
const inputStyle = { padding: '10px', fontSize: '1rem', border: '1px solid #ccc', borderRadius: '4px' };
const buttonStyle = { padding: '12px', fontSize: '1rem', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' };
const errorStyle = { color: 'red', marginTop: '10px', textAlign: 'center' };


const LoginPage = () => {
  // Estados para controlar os inputs e a mensagem de erro
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');
  const [error, setError] = useState('');

  // Inicializa o hook de navegação
  const navigate = useNavigate();

  // Substituímos o alert pela lógica de verdade
  const handleLogin = async (e) => {
    e.preventDefault();
    setError(''); // Limpa erros anteriores

    try {
        const response = await axios.post('/api/auth/login', { login, senha });
        const { token, usuario } = response.data;
        
        localStorage.setItem('authToken', token);
        localStorage.setItem('user', JSON.stringify(usuario));

        // ====> LÓGICA DE REDIRECIONAMENTO INTELIGENTE <====
        if (usuario.nivel_acesso === 'admin') {
            navigate('/admin'); // Admin vai para o Centro de Comando
        } else {
            navigate('/operacional'); // Operador vai para o Painel Operacional
        }
    } catch (err) {
      // 5. Se o backend respondeu com erro (ex: 401 Credenciais Inválidas)...
      if (err.response && err.response.data) {
        setError(err.response.data.error || 'Erro ao tentar fazer login.');
      } else {
        setError('Não foi possível conectar ao servidor.');
      }
      console.error('Erro de login:', err);
    }
  };

  return (
    <div style={pageStyle}>
      <h1>Sistema de Estacionamento</h1>
      <form onSubmit={handleLogin} style={formStyle}>
        <h2>Acessar o Painel</h2>
        <input 
          type="text" 
          placeholder="Login" 
          required 
          style={inputStyle} 
          value={login}
          onChange={(e) => setLogin(e.target.value)}
        />
        <input 
          type="password" 
          placeholder="Senha" 
          required 
          style={inputStyle}
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        {/* Mostra a mensagem de erro se ela existir */}
        {error && <p style={errorStyle}>{error}</p>}
        
        <button type="submit" style={buttonStyle}>Entrar</button>
      </form>
    </div>
  );
};

export default LoginPage;
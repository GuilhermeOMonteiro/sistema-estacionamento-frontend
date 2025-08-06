// Arquivo: src/components/Navbar.jsx

import { useNavigate, Link } from 'react-router-dom';

// Estilos
const navbarStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '10px 40px',
  background: '#1a202c', // Um cinza mais escuro, mais profissional
  color: 'white',
  height: '60px', // Altura fixa
  boxSizing: 'border-box'
};

const buttonStyle = {
  background: '#e53e3e', // Vermelho para a ação de Sair
  border: 'none',
  color: 'white',
  padding: '8px 16px',
  borderRadius: '6px',
  fontWeight: 'bold',
  cursor: 'pointer',
  transition: 'background-color 0.2s'
};

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  marginLeft: '20px',
  fontWeight: 500
};

const Navbar = () => {
  const navigate = useNavigate();
  
  // Lê os dados do usuário do localStorage para obter o nome.
  // Usamos um try/catch para evitar erros se o JSON estiver mal formatado.
  let userData = null;
  try {
    userData = JSON.parse(localStorage.getItem('user'));
  } catch (e) {
    console.error("Erro ao ler dados do usuário do localStorage", e);
  }
  
  // ===== A LÓGICA DO LOGOUT (A PARTE IMPORTANTE) =====
  const handleLogout = () => {
    // 1. Limpa os "passaportes" do navegador
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    
    // 2. Redireciona o usuário de volta para a tela de login
    // O 'replace: true' impede que o usuário volte para a página anterior com o botão "voltar" do navegador.
    navigate('/login', { replace: true });
  };
  
  return (
    <nav style={navbarStyle}>
      <Link to="/operacional" style={{ ...linkStyle, marginLeft: 0, fontSize: '1.2rem' }}>
        Sistema de Estacionamento
      </Link>
      
      {/* Mostra o menu do usuário apenas se os dados dele existirem */}
      {userData ? (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span>Olá, {userData.nome}</span>
          
          {/* Mostra o link para o Centro de Comando apenas para admins */}
          {userData.nivel_acesso === 'admin' && (
            <Link to="/admin" style={linkStyle}>
              Centro de Comando
            </Link>
          )}
          
          {/* O BOTÃO COM O EVENTO ONCLICK CORRETO */}
          <button onClick={handleLogout} style={{ ...buttonStyle, marginLeft: '20px' }}>
            Sair
          </button>
        </div>
      ) : null}
    </nav>
  );
};

export default Navbar;
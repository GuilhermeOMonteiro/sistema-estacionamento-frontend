// Arquivo: src/layouts/ProtectedLayout.jsx

import { Navigate, Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

// O componente agora aceita uma prop: 'requiredRole'
// que dirá qual permissão é necessária para as rotas dentro dele.
const ProtectedLayout = ({ requiredRole }) => {
  // 1. Verifica se está logado (lógica que já tínhamos)
  const token = localStorage.getItem('authToken');
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // 2. Se está logado, pega os dados do usuário para verificar a permissão
  const userData = JSON.parse(localStorage.getItem('user'));
  
  // Checagem de segurança: se não houver dados do usuário, desloga.
  if (!userData) {
      localStorage.clear();
      return <Navigate to="/login" replace />;
  }
  
  // 3. VERIFICAÇÃO DE PERMISSÃO (A NOVA LÓGICA)
  // Se uma 'requiredRole' foi especificada E o nível do usuário NÃO BATE com o necessário...
  if (requiredRole && userData.nivel_acesso !== requiredRole) {
    // ...então o acesso é negado. Redireciona para o dashboard padrão.
    // Isso impede que um operador acesse a página do admin.
    return <Navigate to="/login" replace />;
  }
  
  // Se passou por todas as verificações, o acesso é permitido.
  // Renderiza o Navbar e o conteúdo da página solicitada.
  return (
    <div>
      <Navbar />
      <main>
        <Outlet /> 
      </main>
    </div>
  );
};

export default ProtectedLayout;
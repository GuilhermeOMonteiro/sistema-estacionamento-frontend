// Arquivo: src/App.jsx

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// Layouts
import ProtectedLayout from './layouts/ProtectedLayout';
import AdminLayout from './layouts/AdminLayout';
// Páginas
import LoginPage from './pages/LoginPage';
import PainelOperacionalPage from './pages/PainelOperacionalPage'; // <--- Nome novo
import MensalistasPage from './pages/MensalistasPage';
import FinanceiroPage from './pages/FinanceiroPage';
import FluxoPage from './pages/FluxoPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota Pública */}
        <Route path="/login" element={<LoginPage />} />
        
        {/* Rotas Protegidas do Centro de Comando (Admin) */}
        <Route element={<ProtectedLayout requiredRole="admin" />}>
            <Route path="/admin" element={<AdminLayout />}>
                
                {/* A rota principal '/admin' redireciona para a sala "financeiro" */}
                <Route index element={<Navigate to="financeiro" replace />} />
                
                {/* Aqui estão nossas "salas" com seus componentes corretos */}
                <Route path="financeiro" element={<FinanceiroPage />} /> 
                <Route path="mensalistas" element={<MensalistasPage />} />
                
                {/* Placeholders para as futuras salas */}
                <Route path="fluxo" element={<FluxoPage />} />
                <Route path="logs" element={<div style={{padding: '40px'}}><h1>Sala de Logs (em construção)</h1></div>} />
                <Route path="configuracoes" element={<div style={{padding: '40px'}}><h1>Sala de Configurações (em construção)</h1></div>} />
            </Route>
        </Route>

        {/* Rota Protegida do Painel Operacional (Acessível por todos logados) */}
        <Route element={<ProtectedLayout />}>
          <Route path="/operacional" element={<PainelOperacionalPage />} /> {/* <--- Rota nova */}
        </Route>

        {/* Rota Raiz Redireciona para o Login */}
        <Route path="/" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
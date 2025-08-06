// Arquivo: src/pages/FinanceiroPage.jsx

import PainelFinanceiro from '../components/PainelFinanceiro';
import PainelFinanceiroGeral from '../components/PainelFinanceiroGeral';

// Podemos reaproveitar este CSS ou criar um novo se quisermos
import './AdminPage.css'; 

const FinanceiroPage = () => {
  return (
    // A classe 'admin-page-wrapper' pode ser renomeada para 'page-wrapper'
    // ou algo mais genérico se quiser.
    <div className="admin-page-wrapper">
      <h1>Relatórios Financeiros</h1>
      <p>Acompanhe a saúde financeira do estacionamento.</p>

      <section>
        <h2>Performance do Dia</h2>
        <PainelFinanceiro gatilho={0} />
      </section>

      <section>
        <h2>Performance Geral (Histórico)</h2>
        <div style={{marginTop: '20px'}}>
          <PainelFinanceiroGeral />
        </div>
      </section>
    </div>
  );
};

// A CORREÇÃO PRINCIPAL: O nome da função deve ser exportado corretamente
export default FinanceiroPage;
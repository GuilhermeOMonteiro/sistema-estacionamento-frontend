
import { useState } from 'react';

// ====> 1. IMPORTAÇÕES LIMPAS <====
// Importamos apenas os componentes que esta página REALMENTE usa.
import KPIsOperacionais from '../components/KPIsOperacionais';
import SeletorDePeriodo from '../components/SeletorDePeriodo';
import GraficosOperacionais from '../components/GraficosOperacionais'; 

// Estilos
import './AdminPage.css';

const FluxoPage = () => {
  // O estado do período continua o mesmo.
  const [periodo, setPeriodo] = useState({
    data_inicio: new Date().toISOString().slice(0, 10),
    data_fim: new Date().toISOString().slice(0, 10),
  });

  const handlePeriodoChange = (novoPeriodo) => {
    setPeriodo(novoPeriodo);
  };

  return (
    <div className="admin-page-wrapper">
      <div className="page-header">
        <h1>Análise de Fluxo e Ocupação</h1>
        <SeletorDePeriodo onPeriodoChange={handlePeriodoChange} />
      </div>
      
      <section>
        <KPIsOperacionais periodo={periodo} />
      </section>
      
      {/* ====> 2. USO CORRETO DO COMPONENTE UNIFICADO <==== */}
      {/* A seção de gráficos agora só precisa deste componente. */}
      <section>
          <GraficosOperacionais periodo={periodo} />
      </section>
    </div>
  );
};

export default FluxoPage;
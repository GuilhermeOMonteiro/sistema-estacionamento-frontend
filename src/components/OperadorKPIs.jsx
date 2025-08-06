// Arquivo: src/components/OperadorKPIs.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';

// Podemos reutilizar os estilos do PainelFinanceiro se quisermos!
import './PainelFinanceiro.css'; 

const OperadorKPIs = ({ gatilho }) => {
  const [totalVeiculos, setTotalVeiculos] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRelatorio = async () => {
      try {
        // Chamada para a mesma API, mas só usaremos um dos dados.
        const response = await axios.get('/api/financeiro/relatorio-diario');
        setTotalVeiculos(parseInt(response.data.total_veiculos, 10) || 0);
      } catch (error) {
        console.error("Erro ao buscar KPIs do operador:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRelatorio();
  }, [gatilho]); // Atualiza sempre que o gatilho mudar.

  if (isLoading) {
      return <div className="painel-financeiro-loading">...</div>
  }

  return (
    <div className="painel-operador-container">
      <div className="kpi-card">
        <span className="kpi-label">Veículos Atendidos Hoje</span>
        <span className="kpi-value">{totalVeiculos}</span>
      </div>
    </div>
  );
};

export default OperadorKPIs;
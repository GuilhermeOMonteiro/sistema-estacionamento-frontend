// Arquivo: src/components/PainelFinanceiroGeral.jsx

import { useState, useEffect } from 'react';
import axios from 'axios';
import './PainelFinanceiro.css'; // Podemos reutilizar o mesmo estilo!

const PainelFinanceiroGeral = () => {
  const [relatorio, setRelatorio] = useState({ faturamento_total: 0, ticket_medio: 0, total_veiculos: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRelatorio = async () => {
      try {
        // Chama a nova API
        const response = await axios.get('/api/financeiro/relatorio-geral');
        const data = response.data;
        setRelatorio({
          faturamento_total: parseFloat(data.faturamento_total) || 0,
          ticket_medio: parseFloat(data.ticket_medio) || 0,
          total_veiculos: parseInt(data.total_veiculos, 10) || 0,
        });
      } catch (error) {
        console.error("Erro ao buscar relatório geral:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRelatorio();
  }, []); // Executa apenas uma vez, na montagem do componente

  const formatarValor = (valor) => {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  if (isLoading) return <div className="painel-financeiro-loading">...</div>;

  return (
    <div className="painel-financeiro-container geral">
      <div className="kpi-card">
        <span className="kpi-label">Faturamento Total (Histórico)</span>
        <span className="kpi-value">{formatarValor(relatorio.faturamento_total)}</span>
      </div>
      <div className="kpi-card">
        <span className="kpi-label">Ticket Médio (Histórico)</span>
        <span className="kpi-value">{formatarValor(relatorio.ticket_medio)}</span>
      </div>
      <div className="kpi-card">
        <span className="kpi-label">Total de Veículos (Histórico)</span>
        <span className="kpi-value">{relatorio.total_veiculos}</span>
      </div>
    </div>
  );
};

export default PainelFinanceiroGeral;
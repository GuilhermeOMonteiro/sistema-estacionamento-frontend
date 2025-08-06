// Arquivo: src/components/PainelFinanceiro.jsx

import { useState, useEffect } from 'react';
import axios from 'axios';
import './PainelFinanceiro.css';

const PainelFinanceiro = ({ gatilho }) => {
  const [relatorio, setRelatorio] = useState({
    faturamento_total: 0,
    ticket_medio: 0,
    total_veiculos: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRelatorio = async () => {
      try {
        const response = await axios.get('/api/financeiro/relatorio-diario');
        // Os valores do SUM e AVG do SQL podem vir como string, garantimos que sejam números.
        const data = response.data;
        setRelatorio({
          faturamento_total: parseFloat(data.faturamento_total) || 0,
          ticket_medio: parseFloat(data.ticket_medio) || 0,
          total_veiculos: parseInt(data.total_veiculos, 10) || 0,
        });
      } catch (error) {
        console.error("Erro ao buscar relatório financeiro:", error);
        // Em caso de erro, não quebra a interface, apenas mostra dados zerados.
        setRelatorio({ faturamento_total: 0, ticket_medio: 0, total_veiculos: 0 });
      } finally {
        setIsLoading(false);
      }
    };

    fetchRelatorio(); // Busca inicial

    // Atualiza o relatório a cada 60 segundos (60000 ms)
    const intervalId = setInterval(fetchRelatorio, 60000);

    return () => clearInterval(intervalId);
  }, [gatilho])
  
  const formatarValor = (valor) => {
      return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  if (isLoading) {
      return <div className="painel-financeiro-loading">Carregando dados financeiros...</div>
  }

  return (
    <div className="painel-financeiro-container">
      <div className="kpi-card">
        <span className="kpi-label">Faturamento do Dia</span>
        <span className="kpi-value">{formatarValor(relatorio.faturamento_total)}</span>
      </div>
      <div className="kpi-card">
        <span className="kpi-label">Ticket Médio</span>
        <span className="kpi-value">{formatarValor(relatorio.ticket_medio)}</span>
      </div>
      <div className="kpi-card">
        <span className="kpi-label">Veículos Finalizados Hoje</span>
        <span className="kpi-value">{relatorio.total_veiculos}</span>
      </div>
    </div>
  );
};

export default PainelFinanceiro;
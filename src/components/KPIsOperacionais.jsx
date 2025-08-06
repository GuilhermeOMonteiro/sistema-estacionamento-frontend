// Arquivo: src/components/KPIsOperacionais.jsx (VERSÃO REATORADA E COMPLETA)

import { useState, useEffect } from 'react';
import axios from 'axios';
// Podemos reutilizar os estilos do painel financeiro, que já são ótimos.
import './PainelFinanceiro.css';

const KPIsOperacionais = ({ periodo }) => {
  // Estado inicializado de forma mais clara
  const [metricas, setMetricas] = useState({ 
    lotacao_atual: 0, 
    tempo_medio_permanencia_minutos: 0, 
    total_pernoite: 0 
  });
  
  const [loading, setLoading] = useState(true);

  // useEffect agora observa a prop 'periodo' para refazer a busca.
  useEffect(() => {
    // A função de busca está dentro do useEffect para ter acesso ao 'periodo' mais recente.
    const fetchMetricas = async () => {
      setLoading(true);
      try {
        // Chamada à nova e única API otimizada de métricas.
        const response = await axios.get('/api/operacional/metricas', { params: periodo });
        
        // Atualiza o estado com os dados recebidos da API, com tratamento para valores nulos.
        setMetricas({
          lotacao_atual: parseInt(response.data.lotacao_atual, 10) || 0,
          tempo_medio_permanencia_minutos: parseFloat(response.data.tempo_medio_permanencia_minutos).toFixed(0) || 0,
          total_pernoite: parseInt(response.data.total_pernoite, 10) || 0,
        });
      } catch (error) {
        // Em caso de erro, loga no console e reseta o estado para zero.
        console.error("Erro ao buscar métricas operacionais:", error);
        setMetricas({ lotacao_atual: 0, tempo_medio_permanencia_minutos: 0, total_pernoite: 0 });
      } finally {
        setLoading(false);
      }
    };
    
    // Se 'periodo' não for nulo, executa a busca.
    if (periodo) {
      fetchMetricas();
    }
  }, [periodo]); // A dependência garante re-execução quando o período muda.

  // Estado de carregamento para feedback visual
  if (loading) {
    return <div className="painel-financeiro-loading">Calculando métricas...</div>;
  }

  // ===== A PARTE JSX QUE FALTAVA (O CORPO DO COMPONENTE) =====
  return (
    <div className="painel-financeiro-container operacional">
      <div className="kpi-card">
        <span className="kpi-label">Lotação Atual</span>
        <span className="kpi-value">{metricas.lotacao_atual} <small>Veículos</small></span>
      </div>
      
      <div className="kpi-card">
        {/* O título muda dinamicamente com base no período */}
        <span className="kpi-label">
          Permanência Média ({periodo.data_inicio === periodo.data_fim ? 'Hoje' : 'Período'})
        </span>
        <span className="kpi-value">{metricas.tempo_medio_permanencia_minutos} <small>min</small></span>
      </div>
      
      {/* O card de pernoite ganha uma classe de 'alerta' se houver veículos */}
      <div className={`kpi-card ${metricas.total_pernoite > 0 ? 'pernoite-alerta' : ''}`}>
        <span className="kpi-label">Veículos em Pernoite</span>
        <span className="kpi-value">{metricas.total_pernoite}</span>
      </div>
    </div>
  );
};

export default KPIsOperacionais;
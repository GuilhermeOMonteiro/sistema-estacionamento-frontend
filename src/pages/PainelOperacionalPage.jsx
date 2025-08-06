// Arquivo: src/pages/DashboardPage.jsx

import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

// Importando os componentes que esta página utiliza
import OperadorKPIs from '../components/OperadorKPIs';
import EntradaManual from '../components/EntradaManual';
import VeiculoCard from '../components/VeiculoCard';
import PainelDetalhes from '../components/PainelDetalhes';

// Importando os estilos necessários
import '../App.css'; 

const PainelOperacionalPage = () => {
  const [veiculos, setVeiculos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedVeiculoId, setSelectedVeiculoId] = useState(null);
  const [filtroPlaca, setFiltroPlaca] = useState('');
  const [gatilhoUpdateFinanceiro, setGatilhoUpdateFinanceiro] = useState(0);

  // Usamos 'useCallback' para que esta função não seja recriada a cada renderização.
  // Isso é uma otimização e previne loops em useEffects mais complexos.
  const forcarAtualizacao = useCallback(async () => {
    try {
      const response = await axios.get('/api/patio');
      setVeiculos(response.data);
      setGatilhoUpdateFinanceiro(prev => prev + 1);
    } catch (err) {
      console.error("Erro ao forçar atualização:", err);
      setError(prevError => prevError || "Falha ao atualizar dados.");
    }
  }, []); // Array de dependências vazio significa que a função nunca muda.
  
  useEffect(() => {
    const fetchInicial = async () => {
      setLoading(true);
      try {
        const response = await axios.get('/api/patio');
        setVeiculos(response.data);
      } catch (err) {
        console.error("Erro na busca inicial:", err);
        setError("Não foi possível carregar os veículos.");
      } finally {
        setLoading(false);
      }
    };

    fetchInicial();
    const intervalId = setInterval(forcarAtualizacao, 10000);
    return () => clearInterval(intervalId);
  }, [forcarAtualizacao]);

  const handleCardClick = (id) => {
    setSelectedVeiculoId(prevId => prevId === id ? null : id);
  };
  
  const veiculosFiltrados = veiculos.filter(veiculo =>
    veiculo.placa.toUpperCase().includes(filtroPlaca.toUpperCase())
  );

  const veiculoSelecionado = veiculos.find(v => v.id === selectedVeiculoId);

  if (loading) {
    return <div className="app-wrapper"><h1>Carregando Painel...</h1></div>;
  }

  if (error) return <div className="app-wrapper"><h1>Erro: {error}</h1></div>;

  return (
    <div className="app-wrapper">
      <header className="main-header">
        <OperadorKPIs gatilho={gatilhoUpdateFinanceiro} />
      </header>

      <div className="app-container">
        <div className="patio-container">
          <header className="patio-header">
            <h1>Dashboard Operacional</h1>
            <h2>Veículos no Pátio: {veiculosFiltrados.length} de {veiculos.length}</h2>
            <EntradaManual onVeiculoAdicionado={forcarAtualizacao} />
            <div className="search-container">
              <input
                type="text"
                className="search-input"
                placeholder="Buscar por placa..."
                value={filtroPlaca}
                onChange={(e) => setFiltroPlaca(e.target.value)}
              />
            </div>
          </header>
          <div className="patio-grid">
            {veiculosFiltrados.length === 0 ? (
              <p>O pátio está vazio ou nenhum veículo corresponde ao filtro.</p>
            ) : (
              veiculosFiltrados.map((veiculo) => (
                <VeiculoCard
                  key={veiculo.id}
                  veiculo={veiculo}
                  onCardClick={handleCardClick}
                  isSelected={veiculo.id === selectedVeiculoId}
                />
              ))
            )}
          </div>
        </div>
        <div className="detalhes-container">
          <PainelDetalhes
            veiculo={veiculoSelecionado}
            onClose={() => setSelectedVeiculoId(null)}
            onVeiculoAtualizado={forcarAtualizacao}
          />
        </div>
      </div>
    </div>
  );
};

export default PainelOperacionalPage;
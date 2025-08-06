// Arquivo: src/components/PainelDetalhes.jsx (VERSÃO FINAL E COMPLETA)

import { useState, useEffect } from 'react';
import axios from 'axios';
import './PainelDetalhes.css';

// Helper para formatar a data e hora
const formataDataHora = (dataString) => {
  const opcoes = {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  };
  return new Date(dataString).toLocaleString('pt-BR', opcoes);
};

const PainelDetalhes = ({ veiculo, onClose, onVeiculoAtualizado }) => {
  const [valorAPagar, setValorAPagar] = useState(null);
  const [isLoadingValor, setIsLoadingValor] = useState(false);
  const [errorValor, setErrorValor] = useState(null);

  useEffect(() => {
    setValorAPagar(null);
    setErrorValor(null);
  }, [veiculo]);

  // ===> NOVA AÇÃO: Forçar Saída Manual <===
  
const handleForcarSaida = async () => {
    if (!veiculo) return;

    const motivo = prompt(
      `ATENÇÃO: Ação irreversível.\nDigite o motivo para forçar a saída do veículo ${veiculo.placa} (ex: "cancela quebrada"):`
    );

    if (motivo) { 
      try {
        // ===> CORREÇÃO APLICADA AQUI <===
        // Enviamos um objeto como segundo parâmetro, que será o 'req.body' no backend.
        await axios.post(`/api/saida/${veiculo.placa}/finalizar-manual`, { motivo: motivo });

        // A linha de log que agora vai funcionar perfeitamente no backend:
        // registrarLog('AVISO', 'Saída Manual', `Saída manual forçada para ${placa}. Motivo: ${motivo}`);
        
        alert(`Saída manual do veículo ${veiculo.placa} registrada com sucesso. Motivo: ${motivo}`);
        onClose();
        onVeiculoAtualizado();
      } catch (error) {
        alert('Ocorreu um erro ao tentar forçar a saída.');
        console.error('Erro ao forçar saída:', error);
      }
    }
  };


  const handleConsultarValor = async () => {
    if (!veiculo) return;
    setIsLoadingValor(true);
    setErrorValor(null);
    try {
      const response = await axios.get(`http://localhost:3001/api/saida/${veiculo.placa}`);
      setValorAPagar(response.data.valor_a_pagar);
    } catch (error) {
      console.error("Erro ao consultar valor:", error);
      setErrorValor("Não foi possível calcular o valor.");
    } finally {
      setIsLoadingValor(false);
    }
  };

  const handleConfirmarPagamento = async () => {
    if (!veiculo || valorAPagar === null) return;
    const confirmou = window.confirm(`Confirmar pagamento de R$ ${valorAPagar} para a placa ${veiculo.placa}?`);
    if (confirmou) {
      try {
        await axios.post(`http://localhost:3001/api/saida/${veiculo.placa}/pagar`);
        alert('Pagamento registrado com sucesso!');
        onClose();
        onVeiculoAtualizado();
      } catch (error) {
        alert('Ocorreu um erro ao registrar o pagamento.');
        console.error("Erro ao registrar pagamento:", error);
      }
    }
  };
  
  // SE NENHUM VEÍCULO ESTIVER SELECIONADO (a parte que faltava)
  if (!veiculo) {
    return (
      <div className="painel-detalhes placeholder">
        <h2>Nenhum veículo selecionado</h2>
        <p>Clique em um veículo na lista para ver os detalhes e ações disponíveis.</p>
      </div>
    );
  }

  const statusClassName = `status-badge ${veiculo.status.toLowerCase()}`;

  // RENDERIZAÇÃO COMPLETA DO PAINEL (a parte principal que faltava)
  return (
    <div className="painel-detalhes active">
      <div className="painel-header">
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>Detalhes do Veículo</h2>
        <div className="placa">{veiculo.placa}</div>
      </div>
      
      <div className="info-grid">
        <p><strong>Status:</strong></p>
        <p><span className={statusClassName}>{veiculo.status}</span></p>

        <p><strong>Entrada:</strong></p>
        <p>{formataDataHora(veiculo.horario_entrada)}</p>

        {veiculo.horario_pagamento && (
          <>
            <p><strong>Pagamento:</strong></p>
            <p>{formataDataHora(veiculo.horario_pagamento)}</p>
          </>
        )}
      </div>

      <div className="action-buttons">
        {veiculo.status === 'Estacionado' && (
          <>
            {valorAPagar === null ? (
              <button onClick={handleConsultarValor} className="btn-pagamento" disabled={isLoadingValor}>
                {isLoadingValor ? 'Calculando...' : '1. Calcular e Registrar Pagamento'}
              </button>
            ) : (
              <button onClick={handleConfirmarPagamento} className="btn-pagamento-confirmar">
                2. Confirmar Pagamento de R$ {valorAPagar}
              </button>
            )}
            {errorValor && <p className="error-message">{errorValor}</p>}
          </>
        )}
        
        {veiculo.status === 'Pago' && (
          <p className="status-message-pago">Veículo já está pago e liberado para sair!</p>
        )}
        <hr className="separator" />
        <button onClick={handleForcarSaida} className="btn-saida">
            Forçar Saída Manual
          </button>
      </div>
    </div>
  );
};

export default PainelDetalhes;
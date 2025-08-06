import { useState, useEffect } from 'react';
import './VeiculoCard.css';

// Função helper para formatar o tempo (continua igual)
const formataTempo = (totalSegundos) => {
  const horas = Math.floor(totalSegundos / 3600);
  const minutos = Math.floor((totalSegundos % 3600) / 60);
  const segundos = totalSegundos % 60;
  const pad = (num) => String(num).padStart(2, '0');
  return `${pad(horas)}:${pad(minutos)}:${pad(segundos)}`;
};

// **CORREÇÃO PRINCIPAL AQUI:** Recebendo 'veiculo', 'onCardClick' e 'isSelected'
const VeiculoCard = ({ veiculo, onCardClick, isSelected }) => {
  
  // A lógica do cronômetro permanece a mesma
  const [tempoDecorrido, setTempoDecorrido] = useState('00:00:00');

  useEffect(() => {
    const intervalId = setInterval(() => {
      const agora = new Date();
      const entrada = new Date(veiculo.horario_entrada);
      const diffSegundos = Math.floor((agora - entrada) / 1000);
      setTempoDecorrido(formataTempo(diffSegundos));
    }, 1000);
    return () => clearInterval(intervalId);
  }, [veiculo.horario_entrada]);
  

  // A lógica do className deve ficar aqui, antes do return.
  const cardClassName = `card-veiculo ${isSelected ? 'selected' : ''}`;
  const statusClassName = `status-badge ${veiculo.status.toLowerCase()}`;


  return (
    <div className={cardClassName} onClick={() => onCardClick(veiculo.id)}>
      <div className="card-header">
        {veiculo.placa}
      </div>
      <div className="card-body">
        <p className="timer-label">Tempo no Pátio</p>
        <p className="timer">{tempoDecorrido}</p>
        <span className={statusClassName}>{veiculo.status}</span>
      </div>
    </div>
  );
};

export default VeiculoCard;
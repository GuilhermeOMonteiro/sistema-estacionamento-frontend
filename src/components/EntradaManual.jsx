// Arquivo: src/components/EntradaManual.jsx

import { useState } from 'react';
import axios from 'axios';
import './EntradaManual.css'; // Vamos criar este arquivo de estilo

// O componente recebe uma função 'onVeiculoAdicionado' do seu pai (App.jsx)
// para que ele possa avisar quando um carro novo for adicionado.
const EntradaManual = ({ onVeiculoAdicionado }) => {
  const [placa, setPlaca] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault(); // Impede o recarregamento padrão da página ao submeter o formulário
    if (!placa) {
      alert('Por favor, digite uma placa.');
      return;
    }

    try {
      await axios.post('http://localhost:3001/api/entrada', { placa: placa.toUpperCase() });
      alert(`Veículo com placa ${placa.toUpperCase()} adicionado com sucesso!`);
      setPlaca(''); // Limpa o campo após o sucesso
      onVeiculoAdicionado(); // Executa a função do pai para atualizar a lista instantaneamente
    } catch (error) {
      if (error.response && error.response.status === 409) {
        alert('Erro: Este veículo já se encontra no pátio.');
      } else {
        alert('Ocorreu um erro ao adicionar o veículo.');
      }
      console.error('Erro ao adicionar veículo:', error);
    }
  };

  return (
    <form className="entrada-manual-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="entrada-manual-input"
        placeholder="AAA0B00"
        value={placa}
        onChange={(e) => setPlaca(e.target.value)}
        maxLength="7"
      />
      <button type="submit" className="entrada-manual-button">
        Registrar Entrada
      </button>
    </form>
  );
};

export default EntradaManual;
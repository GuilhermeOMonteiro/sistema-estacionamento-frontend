import { useState, useEffect } from 'react';
import axios from 'axios';
import './MensalistasPage.css'; // Criaremos este arquivo de estilo

const MensalistasPage = () => {
  const [mensalistas, setMensalistas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMensalistas = async () => {
      try {
        const response = await axios.get('/api/mensalistas');
        setMensalistas(response.data);
      } catch (error) {
        console.error("Erro ao buscar mensalistas:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMensalistas();
  }, []);

  if (loading) return <div className="mensalistas-wrapper"><h1>Carregando mensalistas...</h1></div>;

  return (
    <div className="mensalistas-wrapper">
      <div className="mensalistas-header">
        <h1>Gerenciamento de Mensalistas</h1>
        <button className="btn-add">Adicionar Novo Mensalista</button>
      </div>
      
      <table className="mensalistas-table">
        <thead>
          <tr>
            <th>Nome Completo</th>
            <th>Placa</th>
            <th>Status Pagamento</th>
            <th>Dia Vencimento</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {mensalistas.map((mensalista) => (
            <tr key={mensalista.id}>
              <td>{mensalista.nome_completo}</td>
              <td>{mensalista.placa_principal}</td>
              <td>
                <span className={`status-pagamento ${mensalista.status_pagamento.toLowerCase()}`}>
                  {mensalista.status_pagamento}
                </span>
              </td>
              <td>{mensalista.dia_vencimento}</td>
              <td>{mensalista.ativo ? 'Ativo' : 'Inativo'}</td>
              <td>
                <button className="btn-action btn-edit">Editar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MensalistasPage;
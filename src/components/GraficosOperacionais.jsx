// Arquivo: src/components/GraficosOperacionais.jsx (VERSÃO FINAL E UNIFICADA)
import { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, AreaChart, Bar, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const GraficosOperacionais = ({ periodo }) => {
  const [dataGraficos, setDataGraficos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!periodo) return;

    const fetchAndProcessData = async () => {
      setLoading(true);
      try {
        const response = await axios.get('/api/operacional/dados-graficos', { params: periodo });
        const eventos = response.data;
        
        const isDailyView = periodo.data_inicio === periodo.data_fim;
        if (isDailyView) {
            const dadosPorHora = Array.from({ length: 24 }, (_, i) => ({ eixoX: `${String(i).padStart(2, '0')}:00`, entradas: 0, saidas: 0, ocupacao: 0 }));
            const dataInicioJS = new Date(periodo.data_inicio + 'T00:00:00Z');
            const dataFimJS = new Date(periodo.data_inicio + 'T23:59:59Z');
            let ocupacaoInicial = 0;
            eventos.forEach(ev => {
                const entrada = new Date(ev.horario_entrada);
                const saida = ev.horario_saida ? new Date(ev.horario_saida) : null;
                if (entrada < dataInicioJS && (saida === null || saida >= dataInicioJS)) { ocupacaoInicial++; }
                if (entrada >= dataInicioJS && entrada <= dataFimJS) { dadosPorHora[entrada.getUTCHours()].entradas++; }
                if (saida && saida >= dataInicioJS && saida <= dataFimJS) { dadosPorHora[saida.getUTCHours()].saidas++; }
            });
            let ocupacaoAcumulada = ocupacaoInicial;
            dadosPorHora.forEach(hora => {
                ocupacaoAcumulada += hora.entradas - hora.saidas;
                hora.ocupacao = ocupacaoAcumulada;
            });
            setDataGraficos(dadosPorHora);
        } else {
            const dadosPorDia = {};
            const inicio = new Date(periodo.data_inicio + 'T00:00:00Z');
            const fim = new Date(periodo.data_fim + 'T23:59:59Z');
            for (let d = new Date(inicio); d <= fim; d.setDate(d.getDate() + 1)) {
                const diaString = d.toLocaleDateString('pt-BR', { timeZone: 'UTC', day: '2-digit', month: '2-digit' });
                dadosPorDia[diaString] = { eixoX: diaString, entradas: 0 };
            }
            eventos.forEach(ev => {
                const entrada = new Date(ev.horario_entrada);
                if (entrada >= inicio && entrada <= fim) {
                    const diaString = entrada.toLocaleDateString('pt-BR', { timeZone: 'UTC', day: '2-digit', month: '2-digit' });
                    if (dadosPorDia[diaString]) { dadosPorDia[diaString].entradas++; }
                }
            });
            setDataGraficos(Object.values(dadosPorDia));
        }
      } catch (err) {
        console.error("Erro ao buscar e processar dados dos gráficos:", err);
        setDataGraficos([]);
      } finally {
        setLoading(false);
      }
    };
    fetchAndProcessData();
  }, [periodo]);
  
  if (loading) return <p style={{ textAlign: 'center', padding: '40px' }}>Processando dados dos gráficos...</p>;

  const isDailyView = periodo.data_inicio === periodo.data_fim;
  
  return (
    <div className="graficos-grid">
      <div className="grafico-container">
        <h3>{isDailyView ? 'Fluxo por Hora' : 'Fluxo de Entradas por Dia'}</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={dataGraficos}>
            <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="eixoX" /><YAxis allowDecimals={false} /><Tooltip /><Legend />
            <Bar dataKey="entradas" fill="#3182ce" name="Entradas" />
            {isDailyView && <Bar dataKey="saidas" fill="#e53e3e" name="Saídas" />}
          </BarChart>
        </ResponsiveContainer>
      </div>
      {isDailyView && (
        <div className="grafico-container">
          <h3>Ocupação por Hora</h3>
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={dataGraficos}>
              <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="eixoX" /><YAxis allowDecimals={false} /><Tooltip /><Legend />
              <Area type="monotone" dataKey="ocupacao" name="Veículos no Pátio" stroke="#dd6b20" fill="#feebc-8" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default GraficosOperacionais;
// src/components/SeletorDePeriodo.jsx
import './SeletorDePeriodo.css';

const SeletorDePeriodo = ({ onPeriodoChange }) => {
    // Função para calcular as datas com base no botão clicado
    const setPeriodo = (periodo) => {
        const hoje = new Date();
        let data_inicio = new Date();
        let data_fim = new Date();

        if (periodo === 'hoje') {
            // já está
        } else if (periodo === 'ultimos_7_dias') {
            data_inicio.setDate(hoje.getDate() - 6);
        } else if (periodo === 'este_mes') {
            data_inicio = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
        }
        
        // Formata para YYYY-MM-DD
        const inicioFormatado = data_inicio.toISOString().slice(0, 10);
        const fimFormatado = data_fim.toISOString().slice(0, 10);

        onPeriodoChange({ data_inicio: inicioFormatado, data_fim: fimFormatado });
    };

    return (
        <div className="seletor-container">
            <button onClick={() => setPeriodo('hoje')}>Hoje</button>
            <button onClick={() => setPeriodo('ultimos_7_dias')}>Últimos 7 dias</button>
            <button onClick={() => setPeriodo('este_mes')}>Este Mês</button>
        </div>
    );
}
export default SeletorDePeriodo;
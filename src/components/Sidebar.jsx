// Arquivo: src/components/Sidebar.jsx
import { NavLink } from 'react-router-dom';
import { FaDollarSign, FaChartLine, FaClipboardList, FaUsers, FaCog } from 'react-icons/fa';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <nav>
        <ul>
          {/* Usamos NavLink em vez de Link para que ele adicione a classe 'active' automaticamente */}
          <li>
            <NavLink to="/admin/financeiro">
              <FaDollarSign /> Relatórios Financeiros
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/fluxo">
              <FaChartLine /> Fluxo e Ocupação
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/logs">
              <FaClipboardList /> Logs do Sistema
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/mensalistas">
              <FaUsers /> Gestão de Mensalistas
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/configuracoes">
              <FaCog /> Configurações de Preços
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
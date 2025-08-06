// Arquivo: src/layouts/AdminLayout.jsx
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const layoutStyle = { display: 'flex' };
const contentStyle = { flexGrow: 1, height: 'calc(100vh - 54px)', overflow: 'auto' };
                                        // subtraindo altura do navbar 
const AdminLayout = () => {
  return (
    <div style={layoutStyle}>
      <Sidebar />
      <div style={contentStyle}>
        {/* As "salas" serão renderizadas aqui */}
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
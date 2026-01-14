import { NavLink } from 'react-router-dom';
import { TABS } from '../api/apiConfig';

const Sidebar = () => {
  return (
    <aside className="w-64 bg-white border-r p-4">
      <h1 className="text-xl font-bold mb-6">API Data Viewer</h1>

      {TABS.map(tab => (
        <NavLink
          key={tab.id}
          to={`/${tab.id}`}
          className={({ isActive }) =>
            `block px-4 py-2 rounded mb-1 ${
              isActive ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'
            }`
          }
        >
          {tab.label}
        </NavLink>
      ))}
    </aside>
  );
};

export default Sidebar;

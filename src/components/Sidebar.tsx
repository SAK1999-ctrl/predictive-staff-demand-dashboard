import { Link, useLocation } from 'react-router-dom';
import { navItems } from '@/data/mockData';

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-[300px] bg-(--color-bg-card-2) border-r border-(--color-border-light) flex flex-col">
      <div className="p-6">
        <img src="/icons/menu.png" alt="Menu" className="w-[70px] h-[72px]" />
      </div>
      
      <nav className="flex-1 px-4">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.id}
              to={item.path}
              className={`flex items-center gap-4 px-6 py-4 mb-2 rounded-[18px] transition-colors ${
                isActive
                  ? 'bg-(--color-sidebar-active) border border-(--color-sidebar-border)'
                  : 'hover:bg-(--color-sidebar-active)/50'
              }`}
            >
              <img src={item.icon} alt={item.label} className="w-[22px] h-[23px]" />
              <span className="nav-text">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
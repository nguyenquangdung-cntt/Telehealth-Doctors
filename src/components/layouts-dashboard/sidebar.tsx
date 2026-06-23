import { NavLink } from "react-router-dom";
import { MENU_ITEMS } from "../../constants/menu";
import logo from "../../../public/logo-sidebar.png";

interface SidebarProps {
  collapsed: boolean;
}

const Sidebar = ({ collapsed}: SidebarProps) => {
  return (
    <aside
      className={`relative z-10 bg-[#0E2683] transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Logo */}
      <div className="flex justify-center py-4">
        <img
          src={logo}
          alt="Logo"
          className={`transition-all duration-300 ${
            collapsed ? "w-10" : "w-52"
          }`}
        />
      </div>

      <nav className="pl-3 space-y-2">
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center py-3.5 rounded-l-full border transition-all duration-300 ${
                  collapsed ? "justify-center px-0" : "gap-3 px-4"
                } ${
                  isActive
                    ? "bg-white border-white text-[#0E2683] -translate-y-1 scale-[1.02] shadow-[0_12px_30px_rgba(0,0,0,0.18)]"
                    : "bg-transparent border-transparent text-white hover:bg-white hover:border-white hover:text-[#0E2683] hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_12px_30px_rgba(0,0,0,0.15)]"
                }`
              }
            >
              <Icon size={20} className="text-current shrink-0" />

              {!collapsed && (
                <span className="font-bold text-current whitespace-nowrap">
                  {item.label}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
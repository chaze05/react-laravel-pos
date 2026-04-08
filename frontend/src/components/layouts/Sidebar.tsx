import { Link, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

export default function Sidebar() {
  const location = useLocation();
  const user = useAuthStore((state) => state.user);

  const menu = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "POS", path: "/pos" },
  ];

  const adminMenu = [
    { name: "Products", path: "/products" },
    { name: "Users", path: "/users" },
    { name: "Reports", path: "/reports" },
  ];

  return (
    <div className="w-64 h-screen bg-gray-900 text-white flex flex-col p-5">
      {/* Logo */}
      <h1 className="text-2xl font-bold mb-8 tracking-wide">
        POS System
      </h1>

      {/* Main Menu */}
      <nav className="flex flex-col gap-2">
        {menu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`p-3 rounded-lg transition ${
              location.pathname === item.path
                ? "bg-blue-600"
                : "hover:bg-gray-800"
            }`}
          >
            {item.name}
          </Link>
        ))}

        {/* Admin Only */}
        {user?.role === "superadmin" &&
          adminMenu.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`p-3 rounded-lg transition ${
                location.pathname === item.path
                  ? "bg-blue-600"
                  : "hover:bg-gray-800"
              }`}
            >
              {item.name}
            </Link>
          ))}
      </nav>
    </div>
  );
}
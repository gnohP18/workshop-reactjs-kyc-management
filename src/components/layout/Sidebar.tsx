// File: Sidebar.tsx
import { type FC, type ReactNode } from "react";
import { FaUser, FaWpforms } from "react-icons/fa";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import type { RootState } from "../../store";

interface MenuItem {
  name: string;
  icon: ReactNode;
  path: string;
  requiredRole: string | null;
}

const menuItemsByRole = (role: string) => {
  console.log(`current ${role}`);

  switch (role) {
    case "officer":
      return [
        {
          name: "Profile",
          icon: <FaUser />,
          path: "/profile",
          requiredRole: null,
        },
        {
          name: "KYC Form",
          icon: <FaWpforms />,
          path: "/kyc",
          requiredRole: null,
        },
        // {
        //   name: "Clients (Officer)",
        //   icon: <FaUsers />,
        //   path: "/clients",
        //   requiredRole: "officer",
        // },
        {
          name: "Review (Officer)",
          icon: <FaMagnifyingGlass />,
          path: "/review",
          requiredRole: "officer",
        },
      ] as MenuItem[];
    default:
      return [
        {
          name: "Profile",
          icon: <FaUser />,
          path: "/profile",
          requiredRole: null,
        },
        {
          name: "KYC Form",
          icon: <FaWpforms />,
          path: "/kyc",
          requiredRole: null,
        },
      ] as MenuItem[];
  }
};

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentPath: string;
}

const Sidebar: FC<SidebarProps> = ({ isOpen, onClose, currentPath }) => {
  const sidebarClasses = `fixed top-0 left-0 z-40 w-64 h-screen pt-14 transition-transform ${
    isOpen ? "translate-x-0" : "-translate-x-full"
  } bg-white border-r border-gray-200 md:translate-x-0 dark:bg-gray-800 dark:border-gray-700`;

  const { currentUser } = useSelector((state: RootState) => state.user);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-gray-900/50 md:hidden"
          onClick={onClose}
        ></div>
      )}

      <aside id="sidebar" className={sidebarClasses} aria-label="Sidenav">
        <div className="h-full overflow-y-auto bg-white px-3 py-5 dark:bg-gray-800">
          <ul className="space-y-2">
            {menuItemsByRole(
              currentUser?.role ?? localStorage.getItem("role") ?? "user",
            ).map((item) => {
              const isActive =
                currentPath.startsWith(item.path) && item.path !== "/";

              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center rounded-lg p-2 text-base font-normal ${
                      isActive
                        ? "bg-orange-600 text-white dark:bg-orange-700"
                        : "text-gray-900 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                    }`}
                    onClick={onClose}
                  >
                    <span className="mr-3 flex h-6 w-6 items-center justify-center">
                      {item.icon}
                    </span>
                    <span className="ml-0">{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

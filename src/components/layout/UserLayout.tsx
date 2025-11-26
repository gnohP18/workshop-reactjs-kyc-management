import { useEffect, useState, type FC, type ReactNode } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import type { AppDispatch, RootState } from "../../store";
import { logout } from "../../store/user-store";
import { fireAlertError } from "../../utils/alert";
import Footer from "./Footer";
import Header from "./Header";
import Sidebar from "./Sidebar";

interface UserLayoutProps {
  children: ReactNode;
}

const UserLayout: FC<UserLayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const { error } = useSelector((state: RootState) => state.app);
  useEffect(() => {
    if (error) {
      fireAlertError(error);
    }
  }, [error]);

  return (
    <div className="bg-gray-50 antialiased dark:bg-gray-900">
      <Header
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        onLogout={() => {
          dispatch(logout());
        }}
      />
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        currentPath={location.pathname}
      />

      <main className="h-auto p-4 pt-20 md:ml-64">
        <div className="min-h-[calc(100vh-100px)] rounded-lg bg-white p-6 shadow dark:bg-gray-800">
          {children}
        </div>

        <Footer />
      </main>
    </div>
  );
};

export default UserLayout;

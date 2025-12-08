import type { ReactNode } from "react";
import { useSelector } from "react-redux";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import OfficerLayout from "../components/layout/OfficerLayout";
import UserLayout from "../components/layout/UserLayout";
import Login from "../features/auth/Login";
import ReviewPage from "../features/review/ReviewPage";
import ClientList from "../features/users/ClientList";
import KYC from "../features/users/KYC";
import Profile from "../features/users/Profile";
import UserProfile from "../features/users/UserProfile";
import { type RootState } from "../store";

const RequireAuth = ({ children }: { children: ReactNode }) => {
  const { token } = useSelector((state: RootState) => state.user);

  return token ? children : <Navigate to="/login" replace />;
};

const RequireRole = ({
  allowed,
  children,
}: {
  allowed: string[];
  children: ReactNode;
}) => {
  const { currentUser } = useSelector((state: RootState) => state.user);

  return currentUser && allowed.includes(currentUser.role) ? (
    children
  ) : (
    <Navigate to="/" replace />
  );
};

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <RequireAuth>
              <Navigate to="/profile" replace />
            </RequireAuth>
          }
        />

        <Route
          path="/profile"
          element={
            <RequireAuth>
              <UserLayout>
                <Profile />
              </UserLayout>
            </RequireAuth>
          }
        />

        <Route
          path="/clients"
          element={
            <RequireAuth>
              <RequireRole allowed={["officer"]}>
                <OfficerLayout>
                  <ClientList />
                </OfficerLayout>
              </RequireRole>
            </RequireAuth>
          }
        />

        <Route
          path="/clients/:id/profile"
          element={
            <RequireAuth>
              <RequireRole allowed={["officer"]}>
                <OfficerLayout>
                  <UserProfile />
                </OfficerLayout>
              </RequireRole>
            </RequireAuth>
          }
        />

        <Route
          path="/kyc"
          element={
            <RequireAuth>
              <OfficerLayout>
                <KYC />
              </OfficerLayout>
            </RequireAuth>
          }
        />

        <Route
          path="/review"
          element={
            <RequireAuth>
              <RequireRole allowed={["officer"]}>
                <OfficerLayout>
                  <ReviewPage />
                </OfficerLayout>
              </RequireRole>
            </RequireAuth>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

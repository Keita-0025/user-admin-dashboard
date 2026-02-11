import { Routes, Route } from "react-router-dom";
import { Home } from "../features/home/pages/Home";
import { Login } from "../features/auth/pages/Login";
import { Setting } from "../features/setting/pages/Setting";
import { UserManagement } from "../features/user-management/pages/UserManagement";
import { NotFoundPage } from "../pages/NotFoundPage";

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Login />} />
    <Route path="/home" element={<Home />}>
      <Route path="setting" element={<Setting />} />
      <Route path="user-management" element={<UserManagement />} />
    </Route>
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

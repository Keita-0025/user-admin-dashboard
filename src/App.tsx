import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./features/home/pages/Home";
import { Login } from "./features/auth/pages/Login";
import { Setting } from "./features/setting/pages/Setting";
import { UserManagement } from "./features/user-management/pages/UserManagement";
import { NotFoundPage } from "./pages/NotFoundPage";

export default function App() {
  return (
    <ChakraProvider value={defaultSystem}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />}>
            <Route path="setting" element={<Setting />} />
            <Route path="user-management" element={<UserManagement />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </ChakraProvider>
  );
}

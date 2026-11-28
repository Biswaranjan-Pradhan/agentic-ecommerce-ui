import { Outlet } from "react-router-dom";
import Header from "./Header";
import { AuthProvider } from "../context/AuthContext";

const RootLayout = () => (
  <AuthProvider>
    <Header />
    <main>
      <Outlet />
    </main>
  </AuthProvider>
);

export default RootLayout;

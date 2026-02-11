import { memo } from "react";
import { Outlet } from "react-router-dom";
import { Header } from "./Header";

export const HomeLayout = memo(() => {
  return (
    <div>
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
});

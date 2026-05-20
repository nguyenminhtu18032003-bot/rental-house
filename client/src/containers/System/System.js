import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { path } from "../../ultils/constant";
import { Header, Sidebar } from "./";

const System = () => {
  const { isLoggedIn } = useSelector((state) => state.auth);

  if (!isLoggedIn) return <Navigate to={`/${path.LOGIN}`} replace={true} />;
  return (
    <div className="dashboard-main min-h-screen">
      <div className="mx-auto grid min-h-screen w-full max-w-[1600px] grid-cols-1 xl:grid-cols-[320px_minmax(0,1fr)]">
        <Sidebar />
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(18,165,90,0.16),transparent_28%),radial-gradient(circle_at_left_center,rgba(245,166,35,0.10),transparent_22%)]" />
          <div className="relative p-4 md:p-6 xl:p-8">
            <Header />
            <main className="mt-6">
              <Outlet />
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default System;

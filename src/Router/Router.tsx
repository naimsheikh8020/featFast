import { Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "../store/auth";

import Layout from "./Layout";
import SignIn from "../Pages/SignIn";

import Dashboard from "../Pages/Dashboard";
import Produkte from "../Pages/Produkte";
import Bestellungen from "../Pages/Bestellungen";
import ErrorPage from "../Pages/ErrorPage";
import type { JSX } from "react";
import Lager from "../Pages/Lager";
import Revenue from "../Pages/Revenue";

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const access = useAuthStore((s) => s.access);
  const hydrated = useAuthStore((s) => s.hydrated);

  if (!hydrated) return <div>Loading...</div>;

  if (!access) return <Navigate to="/signin" replace />;

  return children;
};

const Router = () => {
  return (
    <Routes>
      <Route path="/signin" element={<SignIn />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="produkte" element={<Produkte />} />
        <Route path="bestellungen" element={<Bestellungen />} />
        <Route path="lager" element={<Lager/>}/>
        <Route path="Einnahmen" element={<Revenue/>}/>
      </Route>

      <Route path="*" element={<ErrorPage />} />
    </Routes>
  );
};

export default Router;

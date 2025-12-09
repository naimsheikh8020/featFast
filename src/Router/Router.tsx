import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "./Layout";
import SignIn from "../Pages/SignIn";

import Dashboard from "../Pages/Dashboard";
import Produkte from "../Pages/Produkte";
import Bestellungen from "../Pages/Bestellungen";
import ErrorPage from "../Pages/ErrorPage";
// import Lager from "../Pages/Lager";

const Router = () => {
  return (
    <Routes>
      <Route path="/signin" element={<SignIn />} />
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="produkte" element={<Produkte />} />
        <Route path="bestellungen" element={<Bestellungen />} />
        {/* <Route path="lager" element={<Lager />} /> */}
      </Route>
      <Route path="*" element={<ErrorPage/>} />
    </Routes>
  );
};

export default Router;

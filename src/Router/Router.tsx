import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Dashboard from "../Pages/Dashboard";
import Produkte from "../Pages/Produkte";
import Lager from "../Pages/Lager";
import Bestellungen from "../Pages/bestellungen";




const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="produkte" element={<Produkte />} />
        <Route path="bestellungen" element={<Bestellungen />} />
        <Route path="lager" element={<Lager />} />
      </Route>
    </Routes>
  )
}

export default Router
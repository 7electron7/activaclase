import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Dashboard from "../pages/Dashboard";
import BancoPreguntas from "../pages/BancoPreguntas";
import GenerarQuiz from "../pages/GenerarQuiz";
import JugarQuiz from "../pages/JugarQuiz";
import Configuracion from "../pages/Configuracion";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<MainLayout />}>

          <Route path="/" element={<Dashboard />} />

          <Route
            path="/preguntas"
            element={<BancoPreguntas />}
          />

          <Route
            path="/quiz"
            element={<GenerarQuiz />}
          />

          <Route
            path="/jugar"
            element={<JugarQuiz />}
          />

          <Route
            path="/configuracion"
            element={<Configuracion />}
          />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
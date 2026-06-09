import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="w-64 bg-slate-800 text-white min-h-screen p-4">

      <h1 className="text-2xl font-bold mb-8">
        ActivaClase
      </h1>

      <nav className="flex flex-col gap-4">

        <Link to="/">Dashboard</Link>

        <Link to="/preguntas">
          Banco de Preguntas
        </Link>

        <Link to="/quiz">
          Generar Quiz
        </Link>

        <Link to="/configuracion">
          Configuración
        </Link>

      </nav>

    </aside>
  );
}

export default Sidebar;
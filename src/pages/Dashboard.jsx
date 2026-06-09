import { useEffect } from "react";
import { supabase } from "../services/supabase";

function Dashboard() {

  useEffect(() => {
    obtenerAsignaturas();
  }, []);

  async function obtenerAsignaturas() {

    const { data, error } = await supabase
      .from("asignaturas")
      .select("*");

    console.log("DATA:", data);
    console.log("ERROR:", error);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">
        Dashboard
      </h1>
    </div>
  );
}

export default Dashboard;
import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

import PreguntaForm from "../components/preguntas/PreguntaForm";
import PreguntaTable from "../components/preguntas/PreguntaTable";

function BancoPreguntas() {
  const [preguntas, setPreguntas] = useState([]);
  const [asignaturas, setAsignaturas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mostrarFormulario, setMostrarFormulario] =
    useState(false);

  const [formulario, setFormulario] = useState({
    enunciado: "",
    alternativa_a: "",
    alternativa_b: "",
    alternativa_c: "",
    alternativa_d: "",
    respuesta_correcta: "A",
    explicacion: "",
    dificultad: "Fácil",
    asignatura_id: "",
  });

  useEffect(() => {
    cargarPreguntas();
    cargarAsignaturas();
  }, []);

  async function cargarPreguntas() {
    setLoading(true);

    const { data, error } = await supabase
      .from("preguntas")
      .select("*")
      .order("id", { ascending: false });

    if (!error) {
      setPreguntas(data);
    }

    setLoading(false);
  }

  async function cargarAsignaturas() {
    const { data, error } = await supabase
      .from("asignaturas")
      .select("*")
      .order("nombre");

    if (!error) {
      setAsignaturas(data);
    }
  }

  async function guardarPregunta() {
    if (!formulario.enunciado.trim()) {
      alert("Debe ingresar una pregunta");
      return;
    }

    if (!formulario.asignatura_id) {
      alert("Seleccione una asignatura");
      return;
    }

    const { error } = await supabase
      .from("preguntas")
      .insert([
        {
          ...formulario,
          asignatura_id: Number(
            formulario.asignatura_id
          ),
        },
      ]);

    if (error) {
      console.error(error);
      return;
    }

    setFormulario({
      enunciado: "",
      alternativa_a: "",
      alternativa_b: "",
      alternativa_c: "",
      alternativa_d: "",
      respuesta_correcta: "A",
      explicacion: "",
      dificultad: "Fácil",
      asignatura_id: "",
    });

    setMostrarFormulario(false);

    await cargarPreguntas();
  }

  return (
    <div className="max-w-7xl mx-auto">

      <div className="flex justify-between items-center mb-6">

        <div>

          <h1 className="text-3xl font-bold">
            Banco de Preguntas
          </h1>

          <p className="text-gray-500 mt-1">
            Administra las preguntas de ActivaClase
          </p>

        </div>

        <button
          onClick={() =>
            setMostrarFormulario(
              !mostrarFormulario
            )
          }
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
          + Nueva Pregunta
        </button>

      </div>

      <PreguntaForm
        mostrarFormulario={mostrarFormulario}
        formulario={formulario}
        setFormulario={setFormulario}
        asignaturas={asignaturas}
        guardarPregunta={guardarPregunta}
        cerrarFormulario={() =>
          setMostrarFormulario(false)
        }
      />

      <PreguntaTable
        preguntas={preguntas}
        asignaturas={asignaturas}
        loading={loading}
      />

    </div>
  );
}

export default BancoPreguntas;
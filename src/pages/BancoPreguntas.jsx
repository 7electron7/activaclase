import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

function BancoPreguntas() {
  const [preguntas, setPreguntas] = useState([]);
  const [loading, setLoading] = useState(true);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const [formulario, setFormulario] = useState({
    enunciado: "",
    alternativa_a: "",
    alternativa_b: "",
    alternativa_c: "",
    alternativa_d: "",
    respuesta_correcta: "A",
    explicacion: "",
    dificultad: "Fácil",
    asignatura_id: 1,
  });

  useEffect(() => {
    cargarPreguntas();
  }, []);

  async function cargarPreguntas() {
    setLoading(true);

    const { data, error } = await supabase
      .from("preguntas")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.error(error);
    } else {
      setPreguntas(data);
    }

    setLoading(false);
  }

  async function guardarPregunta() {
    if (!formulario.enunciado.trim()) {
      alert("Debe ingresar una pregunta");
      return;
    }

    const { error } = await supabase
      .from("preguntas")
      .insert([formulario]);

    if (error) {
      console.error(error);
      alert("Error al guardar la pregunta");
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
      asignatura_id: 1,
    });

    setMostrarFormulario(false);

    await cargarPreguntas();

    alert("Pregunta guardada correctamente");
  }

  return (
    <div className="max-w-7xl mx-auto">

      {/* ENCABEZADO */}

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
            setMostrarFormulario(!mostrarFormulario)
          }
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
          + Nueva Pregunta
        </button>

      </div>

      {/* FORMULARIO */}

      {mostrarFormulario && (

        <div className="bg-white rounded-xl shadow-md p-6 mb-6">

          <h2 className="text-xl font-semibold mb-4">
            Nueva Pregunta
          </h2>

          <div className="grid gap-4">

            <textarea
              placeholder="Ingrese la pregunta"
              className="border rounded-lg p-3"
              rows="3"
              value={formulario.enunciado}
              onChange={(e) =>
                setFormulario({
                  ...formulario,
                  enunciado: e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Alternativa A"
              className="border rounded-lg p-3"
              value={formulario.alternativa_a}
              onChange={(e) =>
                setFormulario({
                  ...formulario,
                  alternativa_a: e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Alternativa B"
              className="border rounded-lg p-3"
              value={formulario.alternativa_b}
              onChange={(e) =>
                setFormulario({
                  ...formulario,
                  alternativa_b: e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Alternativa C"
              className="border rounded-lg p-3"
              value={formulario.alternativa_c}
              onChange={(e) =>
                setFormulario({
                  ...formulario,
                  alternativa_c: e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Alternativa D"
              className="border rounded-lg p-3"
              value={formulario.alternativa_d}
              onChange={(e) =>
                setFormulario({
                  ...formulario,
                  alternativa_d: e.target.value,
                })
              }
            />

            <div className="grid md:grid-cols-2 gap-4">

              <div>

                <label className="block mb-1 font-medium">
                  Respuesta Correcta
                </label>

                <select
                  className="border rounded-lg p-3 w-full"
                  value={formulario.respuesta_correcta}
                  onChange={(e) =>
                    setFormulario({
                      ...formulario,
                      respuesta_correcta: e.target.value,
                    })
                  }
                >
                  <option value="A">Alternativa A</option>
                  <option value="B">Alternativa B</option>
                  <option value="C">Alternativa C</option>
                  <option value="D">Alternativa D</option>
                </select>

              </div>

              <div>

                <label className="block mb-1 font-medium">
                  Dificultad
                </label>

                <select
                  className="border rounded-lg p-3 w-full"
                  value={formulario.dificultad}
                  onChange={(e) =>
                    setFormulario({
                      ...formulario,
                      dificultad: e.target.value,
                    })
                  }
                >
                  <option value="Fácil">Fácil</option>
                  <option value="Media">Media</option>
                  <option value="Difícil">Difícil</option>
                </select>

              </div>

            </div>

            <textarea
              placeholder="Explicación (opcional)"
              className="border rounded-lg p-3"
              rows="3"
              value={formulario.explicacion}
              onChange={(e) =>
                setFormulario({
                  ...formulario,
                  explicacion: e.target.value,
                })
              }
            />

            <div className="flex gap-3">

              <button
                onClick={guardarPregunta}
                className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
              >
                Guardar Pregunta
              </button>

              <button
                onClick={() =>
                  setMostrarFormulario(false)
                }
                className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded-lg"
              >
                Cancelar
              </button>

            </div>

          </div>

        </div>

      )}

      {/* TABLA */}

      <div className="bg-white rounded-xl shadow-md overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="text-left p-4">
                ID
              </th>

              <th className="text-left p-4">
                Pregunta
              </th>

              <th className="text-left p-4">
                Dificultad
              </th>

            </tr>

          </thead>

          <tbody>

            {loading ? (

              <tr>
                <td
                  colSpan="3"
                  className="p-6 text-center"
                >
                  Cargando...
                </td>
              </tr>

            ) : preguntas.length === 0 ? (

              <tr>
                <td
                  colSpan="3"
                  className="p-6 text-center"
                >
                  No existen preguntas registradas
                </td>
              </tr>

            ) : (

              preguntas.map((pregunta) => (

                <tr
                  key={pregunta.id}
                  className="border-t hover:bg-gray-50"
                >

                  <td className="p-4">
                    {pregunta.id}
                  </td>

                  <td className="p-4">
                    {pregunta.enunciado}
                  </td>

                  <td className="p-4">
                    {pregunta.dificultad}
                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default BancoPreguntas;
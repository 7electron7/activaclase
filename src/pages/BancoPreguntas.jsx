import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { supabase } from "../services/supabase";

import PreguntaForm from "../components/preguntas/PreguntaForm";
import PreguntaTable from "../components/preguntas/PreguntaTable";

const formularioInicial = {
  enunciado: "",
  alternativa_a: "",
  alternativa_b: "",
  alternativa_c: "",
  alternativa_d: "",
  respuesta_correcta: "A",
  explicacion: "",
  dificultad: "Fácil",
  asignatura_id: "",
  unidad_id: "",
  nueva_unidad: "",
};

const nuevaPreguntaMismaUnidad = (
  asignaturaId,
  unidadId
) => ({
  ...formularioInicial,
  asignatura_id: String(asignaturaId),
  unidad_id: String(unidadId),
});

function BancoPreguntas() {
  const [preguntas, setPreguntas] = useState([]);
  const [asignaturas, setAsignaturas] = useState([]);
  const [unidades, setUnidades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mostrarFormulario, setMostrarFormulario] =
    useState(false);
  const [preguntaEditando, setPreguntaEditando] =
    useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [asignaturaFiltro, setAsignaturaFiltro] =
    useState("");
  const [unidadFiltro, setUnidadFiltro] =
    useState("");

  const [formulario, setFormulario] =
    useState(formularioInicial);

  useEffect(() => {
    cargarPreguntas();
    cargarAsignaturas();
    cargarUnidades();
  }, []);

  useEffect(() => {
    if (!unidadFiltro) return;

    const unidadSeleccionada = unidades.find(
      (unidad) => unidad.id === Number(unidadFiltro)
    );

    if (
      unidadSeleccionada &&
      asignaturaFiltro &&
      unidadSeleccionada.asignatura_id !==
        Number(asignaturaFiltro)
    ) {
      setUnidadFiltro("");
    }
  }, [asignaturaFiltro, unidadFiltro, unidades]);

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

  async function cargarUnidades() {
    const { data, error } = await supabase
      .from("unidades")
      .select("*")
      .order("nombre");

    if (!error) {
      setUnidades(data);
    }
  }

  async function obtenerUnidadId() {
    const asignaturaId = Number(formulario.asignatura_id);
    const nuevaUnidad = formulario.nueva_unidad.trim();

    if (!nuevaUnidad) {
      return Number(formulario.unidad_id);
    }

    const { data: unidadExistente, error: errorBusqueda } =
      await supabase
        .from("unidades")
        .select("id")
        .eq("asignatura_id", asignaturaId)
        .ilike("nombre", nuevaUnidad)
        .maybeSingle();

    if (errorBusqueda) {
      throw errorBusqueda;
    }

    if (unidadExistente) {
      return unidadExistente.id;
    }

    const { data: unidadCreada, error: errorCreacion } =
      await supabase
        .from("unidades")
        .insert([
          {
            nombre: nuevaUnidad,
            asignatura_id: asignaturaId,
          },
        ])
        .select("id")
        .single();

    if (errorCreacion) {
      throw errorCreacion;
    }

    await cargarUnidades();

    return unidadCreada.id;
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

    if (
      !formulario.unidad_id &&
      !formulario.nueva_unidad.trim()
    ) {
      alert("Seleccione o ingrese una unidad");
      return;
    }

    let unidadId;

    try {
      unidadId = await obtenerUnidadId();
    } catch (error) {
      console.error(error);
      return;
    }

    const datosPregunta = {
      enunciado: formulario.enunciado,
      alternativa_a: formulario.alternativa_a,
      alternativa_b: formulario.alternativa_b,
      alternativa_c: formulario.alternativa_c,
      alternativa_d: formulario.alternativa_d,
      respuesta_correcta: formulario.respuesta_correcta,
      explicacion: formulario.explicacion,
      dificultad: formulario.dificultad,
      asignatura_id: Number(
        formulario.asignatura_id
      ),
      unidad_id: unidadId,
    };

    const consulta = preguntaEditando
      ? supabase
          .from("preguntas")
          .update(datosPregunta)
          .eq("id", preguntaEditando.id)
      : supabase
          .from("preguntas")
          .insert([datosPregunta]);

    const { error } = await consulta;

    if (error) {
      console.error(error);
      return;
    }

    await cargarPreguntas();

    if (preguntaEditando) {
      setFormulario(formularioInicial);
      setPreguntaEditando(null);
      setMostrarFormulario(false);
      return;
    }

    const resultado = await Swal.fire({
      title: "Pregunta guardada",
      text: "Desea agregar otra pregunta a la misma asignatura y unidad?",
      icon: "success",
      showCancelButton: true,
      confirmButtonText: "Si, agregar otra",
      cancelButtonText: "No, volver",
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#4b5563",
    });

    setPreguntaEditando(null);

    if (resultado.isConfirmed) {
      setFormulario(
        nuevaPreguntaMismaUnidad(
          formulario.asignatura_id,
          unidadId
        )
      );
      setMostrarFormulario(true);
      return;
    }

    setFormulario(formularioInicial);
    setMostrarFormulario(false);
  }

  function prepararNuevaPregunta() {
    setFormulario(formularioInicial);
    setPreguntaEditando(null);
    setMostrarFormulario(true);
  }

  function editarPregunta(pregunta) {
    setPreguntaEditando(pregunta);
    setFormulario({
      enunciado: pregunta.enunciado || "",
      alternativa_a: pregunta.alternativa_a || "",
      alternativa_b: pregunta.alternativa_b || "",
      alternativa_c: pregunta.alternativa_c || "",
      alternativa_d: pregunta.alternativa_d || "",
      respuesta_correcta:
        pregunta.respuesta_correcta || "A",
      explicacion: pregunta.explicacion || "",
      dificultad: pregunta.dificultad || "Fácil",
      asignatura_id: pregunta.asignatura_id
        ? String(pregunta.asignatura_id)
        : "",
      unidad_id: pregunta.unidad_id
        ? String(pregunta.unidad_id)
        : "",
      nueva_unidad: "",
    });
    setMostrarFormulario(true);
  }

  async function eliminarPregunta(pregunta) {
    const resultado = await Swal.fire({
      title: "¿Desea eliminar esta pregunta?",
      text: "Esta accion no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#4b5563",
      confirmButtonText: "Si, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (!resultado.isConfirmed) return;

    const { error } = await supabase
      .from("preguntas")
      .delete()
      .eq("id", pregunta.id);

    if (error) {
      console.error(error);
      return;
    }

    if (preguntaEditando?.id === pregunta.id) {
      setFormulario(formularioInicial);
      setPreguntaEditando(null);
      setMostrarFormulario(false);
    }

    await cargarPreguntas();
  }

  async function eliminarUnidad(unidad) {
    const { count, error: errorConteo } = await supabase
      .from("preguntas")
      .select("id", {
        count: "exact",
        head: true,
      })
      .eq("unidad_id", unidad.id);

    if (errorConteo) {
      console.error(errorConteo);
      return;
    }

    if (count > 0) {
      await Swal.fire({
        title: "No se puede eliminar",
        text: "La unidad contiene preguntas asociadas.",
        icon: "info",
        confirmButtonText: "Entendido",
      });
      return;
    }

    const resultado = await Swal.fire({
      title: "Si estas seguro?",
      text: `Se eliminara la unidad "${unidad.nombre}".`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#4b5563",
      confirmButtonText: "Si, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (!resultado.isConfirmed) return;

    const { error } = await supabase
      .from("unidades")
      .delete()
      .eq("id", unidad.id);

    if (error) {
      console.error(error);
      return;
    }

    if (unidadFiltro === String(unidad.id)) {
      setUnidadFiltro("");
    }

    if (formulario.unidad_id === String(unidad.id)) {
      setFormulario({
        ...formulario,
        unidad_id: "",
      });
    }

    await cargarUnidades();
  }

  function cerrarFormulario() {
    setFormulario(formularioInicial);
    setPreguntaEditando(null);
    setMostrarFormulario(false);
  }

  const preguntasFiltradas = preguntas.filter(
    (pregunta) => {
      const coincideTexto = pregunta.enunciado
        ?.toLowerCase()
        .includes(busqueda.toLowerCase().trim());

      const coincideAsignatura = asignaturaFiltro
        ? pregunta.asignatura_id ===
          Number(asignaturaFiltro)
        : true;

      const coincideUnidad = unidadFiltro
        ? pregunta.unidad_id === Number(unidadFiltro)
        : true;

      return (
        coincideTexto &&
        coincideAsignatura &&
        coincideUnidad
      );
    }
  );

  const unidadesFiltroDisponibles = asignaturaFiltro
    ? unidades.filter(
        (unidad) =>
          unidad.asignatura_id ===
          Number(asignaturaFiltro)
      )
    : unidades;

  const contarPreguntasPorUnidad = (unidadId) =>
    preguntas.filter(
      (pregunta) => pregunta.unidad_id === unidadId
    ).length;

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
          onClick={prepararNuevaPregunta}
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
        unidades={unidades}
        guardarPregunta={guardarPregunta}
        cerrarFormulario={cerrarFormulario}
        preguntaEditando={preguntaEditando}
      />

      <div className="mb-5 rounded-xl bg-white p-4 shadow-md">
        <div className="grid gap-4 md:grid-cols-[1fr_240px_240px]">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Buscar pregunta
            </label>

            <input
              type="text"
              value={busqueda}
              onChange={(e) =>
                setBusqueda(e.target.value)
              }
              placeholder="Buscar por texto de la pregunta"
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Filtrar por asignatura
            </label>

            <select
              value={asignaturaFiltro}
              onChange={(e) => {
                setAsignaturaFiltro(e.target.value);
                setUnidadFiltro("");
              }}
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
            >
              <option value="">
                Todas las asignaturas
              </option>

              {asignaturas.map((asignatura) => (
                <option
                  key={asignatura.id}
                  value={asignatura.id}
                >
                  {asignatura.nombre}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Filtrar por unidad
            </label>

            <select
              value={unidadFiltro}
              onChange={(e) =>
                setUnidadFiltro(e.target.value)
              }
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
            >
              <option value="">
                Todas las unidades
              </option>

              {unidadesFiltroDisponibles.map((unidad) => (
                <option
                  key={unidad.id}
                  value={unidad.id}
                >
                  {unidad.nombre}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mb-5 rounded-xl bg-white p-4 shadow-md">
        <div className="mb-3 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Unidades
            </h2>
            <p className="text-sm text-gray-500">
              Borra unidades solo cuando no tienen preguntas.
            </p>
          </div>
        </div>

        {unidadesFiltroDisponibles.length === 0 ? (
          <p className="rounded-lg border border-dashed border-gray-300 p-4 text-sm text-gray-500">
            No existen unidades para mostrar.
          </p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {unidadesFiltroDisponibles.map((unidad) => {
              const asignatura = asignaturas.find(
                (item) => item.id === unidad.asignatura_id
              );
              const totalPreguntas =
                contarPreguntasPorUnidad(unidad.id);

              return (
                <div
                  key={unidad.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-gray-900">
                      {unidad.nombre}
                    </p>
                    <p className="text-sm text-gray-500">
                      {asignatura?.nombre || "-"} - {totalPreguntas} preguntas
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => eliminarUnidad(unidad)}
                    className="shrink-0 rounded-lg p-2 text-red-600 hover:bg-red-50"
                    title="Eliminar unidad"
                    aria-label="Eliminar unidad"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 6h18" />
                      <path d="M8 6V4h8v2" />
                      <path d="M19 6l-1 14H6L5 6" />
                      <path d="M10 11v6" />
                      <path d="M14 11v6" />
                    </svg>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <PreguntaTable
        preguntas={preguntasFiltradas}
        asignaturas={asignaturas}
        unidades={unidades}
        loading={loading}
        editarPregunta={editarPregunta}
        eliminarPregunta={eliminarPregunta}
      />

    </div>
  );
}

export default BancoPreguntas;

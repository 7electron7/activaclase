import Modal from "../common/Modal";

function PreguntaForm({
    mostrarFormulario,
    formulario,
    setFormulario,
    asignaturas,
    unidades,
    guardarPregunta,
    cerrarFormulario,
    preguntaEditando,
  }) {
    const titulo = preguntaEditando
      ? "Editar Pregunta"
      : "Nueva Pregunta";

    const descripcion = preguntaEditando
      ? "Actualiza los datos de la pregunta seleccionada."
      : "Completa los datos para registrar una nueva pregunta.";

    const unidadesDisponibles = formulario.asignatura_id
      ? unidades.filter(
          (unidad) =>
            unidad.asignatura_id ===
            Number(formulario.asignatura_id)
        )
      : [];
  
    return (
      <Modal
        abierto={mostrarFormulario}
        titulo={titulo}
        descripcion={descripcion}
        cerrar={cerrarFormulario}
      >
        <div className="grid gap-5">

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Asignatura
            </label>
  
            <select
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              value={formulario.asignatura_id}
              onChange={(e) =>
                setFormulario({
                  ...formulario,
                  asignatura_id: e.target.value,
                  unidad_id: "",
                  nueva_unidad: "",
                })
              }
            >
              <option value="">
                Seleccione una asignatura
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

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Unidad
              </label>

              <select
                className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                value={formulario.unidad_id}
                onChange={(e) =>
                  setFormulario({
                    ...formulario,
                    unidad_id: e.target.value,
                    nueva_unidad: "",
                  })
                }
                disabled={!formulario.asignatura_id}
              >
                <option value="">
                  Seleccione una unidad
                </option>

                {unidadesDisponibles.map((unidad) => (
                  <option
                    key={unidad.id}
                    value={unidad.id}
                  >
                    {unidad.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Nueva unidad
              </label>

              <input
                type="text"
                placeholder="Ej: Fracciones"
                className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
                value={formulario.nueva_unidad}
                onChange={(e) =>
                  setFormulario({
                    ...formulario,
                    nueva_unidad: e.target.value,
                    unidad_id: "",
                  })
                }
                disabled={!formulario.asignatura_id}
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Pregunta
            </label>
  
            <textarea
              placeholder="Ingrese la pregunta"
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              rows="3"
              value={formulario.enunciado}
              onChange={(e) =>
                setFormulario({
                  ...formulario,
                  enunciado: e.target.value,
                })
              }
            />
          </div>
  
          <div className="grid gap-4 md:grid-cols-2">
            <input
              type="text"
              placeholder="Alternativa A"
              className="rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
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
              className="rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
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
              className="rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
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
              className="rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              value={formulario.alternativa_d}
              onChange={(e) =>
                setFormulario({
                  ...formulario,
                  alternativa_d: e.target.value,
                })
              }
            />
          </div>
  
          <div className="grid gap-4 md:grid-cols-2">
  
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Respuesta Correcta
              </label>
  
              <select
                className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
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
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Dificultad
              </label>
  
              <select
                className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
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
  
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Explicacion
            </label>

            <textarea
              placeholder="Explicacion opcional"
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              rows="3"
              value={formulario.explicacion}
              onChange={(e) =>
                setFormulario({
                  ...formulario,
                  explicacion: e.target.value,
                })
              }
            />
          </div>
  
          <div className="flex justify-end gap-3 border-t border-gray-200 pt-5">
  
            <button
              type="button"
              onClick={cerrarFormulario}
              className="rounded-lg border border-gray-300 px-5 py-2 text-gray-700 hover:bg-gray-50"
            >
              Cancelar
            </button>

            <button
              type="button"
              onClick={guardarPregunta}
              className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
            >
              {preguntaEditando
                ? "Actualizar Pregunta"
                : "Guardar Pregunta"}
            </button>
  
          </div>
  
        </div>
      </Modal>
    );
  }
  
  export default PreguntaForm;

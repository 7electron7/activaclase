function PreguntaTable({
    preguntas,
    asignaturas,
    unidades,
    loading,
    editarPregunta,
    eliminarPregunta,
  }) {
    return (
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
  
        <table className="w-full">
  
          <thead className="bg-gray-100">
  
            <tr>
              <th className="text-left p-4">ID</th>
              <th className="text-left p-4">Pregunta</th>
              <th className="text-left p-4">Dificultad</th>
              <th className="text-left p-4">Asignatura</th>
              <th className="text-left p-4">Unidad</th>
              <th className="text-right p-4">Acciones</th>
            </tr>
  
          </thead>
  
          <tbody>
  
            {loading ? (
  
              <tr>
                <td
                  colSpan="6"
                  className="p-6 text-center"
                >
                  Cargando...
                </td>
              </tr>
  
            ) : preguntas.length === 0 ? (
  
              <tr>
                <td
                  colSpan="6"
                  className="p-6 text-center"
                >
                  No existen preguntas registradas
                </td>
              </tr>
  
            ) : (
  
              preguntas.map((pregunta) => {
  
                const asignatura = asignaturas.find(
                  (a) =>
                    a.id === pregunta.asignatura_id
                );

                const unidad = unidades.find(
                  (u) =>
                    u.id === pregunta.unidad_id
                );
  
                return (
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
  
                    <td className="p-4">
                      {asignatura?.nombre || "-"}
                    </td>

                    <td className="p-4">
                      {unidad?.nombre || "-"}
                    </td>

                    <td className="p-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            editarPregunta(pregunta)
                          }
                          className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                          title="Editar pregunta"
                          aria-label="Editar pregunta"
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
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                          </svg>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            eliminarPregunta(pregunta)
                          }
                          className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                          title="Eliminar pregunta"
                          aria-label="Eliminar pregunta"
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
                    </td>
                  </tr>
                );
              })
  
            )}
  
          </tbody>
  
        </table>
  
      </div>
    );
  }
  
  export default PreguntaTable;

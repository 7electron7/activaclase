function PreguntaTable({
    preguntas,
    asignaturas,
    loading,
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
            </tr>
  
          </thead>
  
          <tbody>
  
            {loading ? (
  
              <tr>
                <td
                  colSpan="4"
                  className="p-6 text-center"
                >
                  Cargando...
                </td>
              </tr>
  
            ) : preguntas.length === 0 ? (
  
              <tr>
                <td
                  colSpan="4"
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
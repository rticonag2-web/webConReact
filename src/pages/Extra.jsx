export default function Extra() {
  const tradiciones = [
    {
      titulo: "Armar el árbol y el pesebre",
      detalle: "Reúne a la familia para colocar las luces, adornos y figuras representativas de la temporada.",
    },
    {
      titulo: "Compartir villancicos",
      detalle: "Acompaña la reunión con canciones clásicas navideñas y un brindis sin alcohol o chocolate caliente.",
    },
    {
      titulo: "Enviar un mensaje de gratitud",
      detalle: "Dedica unas palabras a las personas que estuvieron presentes durante el año.",
    },
  ];

  return (
    <div>
      <h2>Rincón Extra: Tradiciones y Mensajes</h2>
      <p>Un espacio libre con ideas para celebrar y cerrar el año en armonía.</p>

      <div className="list-group my-3">
        {tradiciones.map((item) => (
          <div key={item.titulo} className="list-group-item">
            <h5 className="mb-1">{item.titulo}</h5>
            <p className="mb-0">{item.detalle}</p>
          </div>
        ))}
      </div>

      <div className="p-3 rounded border bg-light">
        <h5 className="mb-1">Mensaje de Fin de Año</h5>
        <p className="mb-0">
          ¡Felices fiestas y un próspero año nuevo lleno de aprendizaje, salud y buenos momentos!
        </p>
      </div>
    </div>
  );
}
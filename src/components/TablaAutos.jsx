const TablaAutos = ({ autosFiltrados, busqueda }) => {
  if (busqueda.length === 0) {
    return (
      <p style={{ backgroundColor: "white", color: "black", padding: "10px", borderRadius: "5px" }}>
        Escribe una marca para ver los autos disponibles.
      </p>
    );
  }

  if (autosFiltrados.length === 0) {
    return (
      <p style={{ backgroundColor: "white", color: "black", padding: "10px", borderRadius: "5px" }}>
        No se encontraron autos de esa marca.
      </p>
    );
  }

  return (
    <table border="1" cellPadding="10" cellSpacing="0" style={{ width: "100%", textAlign: "center" }}>
      <thead style={{ backgroundColor: "#eee" }}>
        <tr>
          <th>Imagen</th>
          <th>Marca</th>
          <th>Modelo</th>
          <th>Año</th>
          <th>Precio</th>
          <th>Color</th>
        </tr>
      </thead>
      <tbody>
        {autosFiltrados.map((auto) => (
          <tr key={auto.id}>
            <td>
              <img src={auto.imagen} alt={auto.modelo} width="120" style={{ borderRadius: "8px" }} />
            </td>
            <td>{auto.marca}</td>
            <td>{auto.modelo}</td>
            <td>{auto.año}</td>
            <td>${auto.precio.toLocaleString()}</td>
            <td>{auto.color}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TablaAutos;

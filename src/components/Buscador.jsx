const Buscador = ({ busqueda, setBusqueda }) => {
  return (
    <input
      type="text"
      placeholder="Buscar por marca..."
      value={busqueda}
      onChange={(e) => setBusqueda(e.target.value)}
      style={{
        padding: "8px",
        marginBottom: "20px",
        width: "250px",
        borderRadius: "4px",
        border: "1px solid #ccc",
      }}
    />
  );
};

export default Buscador;

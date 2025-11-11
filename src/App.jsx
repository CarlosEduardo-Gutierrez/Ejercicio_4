import React, { useEffect, useState } from "react";
import { obtenerAutos} from "./services/auto_services";
import Buscador from "./components/Buscador";
import TablaAutos from "./components/TablaAutos";

function App() {
  const [autos, setAutos] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    obtenerAutos().then((data) => setAutos(data));
  }, []);

  const autosFiltrados = autos.filter((auto) =>
    auto.marca.toLowerCase().startsWith(busqueda.toLowerCase())
  );

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Catálogo de Autos</h1>
      <Buscador busqueda={busqueda} setBusqueda={setBusqueda} />
      <TablaAutos autosFiltrados={autosFiltrados} busqueda={busqueda} />
    </div>
  );
}

export default App;

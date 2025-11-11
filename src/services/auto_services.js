const API_URL = "http://localhost:3001/autos";

export const obtenerAutos = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Error al obtener los autos");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
};

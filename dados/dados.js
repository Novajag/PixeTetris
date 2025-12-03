import * as FileSystem from "expo-file-system";
import Papa from "papaparse";

const fileUri = FileSystem.documentDirectory + "datos.csv";
const archivo = new FileSystem.File(fileUri);

// Crear CSV si no existe
export async function crearCSVsiNoExiste() {
  const existe = await archivo.existsAsync();

  if (!existe) {
    const datosIniciales = [
      { id: 1, nombre: "Usuario Base", score: 0 }
    ];

    const csv = Papa.unparse(datosIniciales);
    await archivo.writeAsync(csv);

    console.log("CSV creado por primera vez");
  } else {
    console.log("CSV ya existe, no se creó");
  }
}

// Leer archivo CSV
export async function leerCSV() {
  const existe = await archivo.existsAsync();
  if (!existe) return null;

  const contenido = await archivo.readAsStringAsync();
  const resultado = Papa.parse(contenido, { header: true });

  return resultado.data.filter(item => item.id);
}

// Buscar registro por ID
export async function buscarPorId(idBuscado) {
  const datos = await leerCSV();
  if (!datos) return null;

  return datos.find(item => Number(item.id) === Number(idBuscado));
}

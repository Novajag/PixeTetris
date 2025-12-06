import * as FileSystem from "expo-file-system/legacy"; // Usamos la API legacy para evitar warnings
import Papa from "papaparse";

const fileUri = FileSystem.documentDirectory + "datos.csv";

// Crear CSV si no existe
export async function crearCSVsiNoExiste() {
  try {
    const existe = await FileSystem.getInfoAsync(fileUri);
    if (!existe.exists) {
      const datosIniciales = [
        { id: 1, nombre: "cria un nuevo usuario", score: 0 }
      ];
      const csv = Papa.unparse(datosIniciales);
      await FileSystem.writeAsStringAsync(fileUri, csv);
      console.log("CSV creado por primera vez");
    } else {
      console.log("CSV ya existe, no se creó");
    }
  } catch (e) {
    console.log("Error creando CSV:", e);
  }
}


export async function leerCSV() {
  try {
    const existe = await FileSystem.getInfoAsync(fileUri);
    if (!existe.exists) return [];

    const contenido = await FileSystem.readAsStringAsync(fileUri);
    const resultado = Papa.parse(contenido, { header: true });
    return resultado.data.filter(item => item.id); 
  } catch (e) {
    console.log("Error leyendo CSV:", e);
    return [];
  }
}


export async function buscarPorId(idBuscado) {
  try {
    const datos = await leerCSV();
    return datos.find(item => Number(item.id) === Number(idBuscado)) || null;
  } catch (e) {
    console.log("Error buscando por ID:", e);
    return null;
  }
}


export async function salvarRegistro(nuevoRegistro) {
  try {
    let datos = await leerCSV();

    const indice = datos.findIndex(item => Number(item.id) === Number(nuevoRegistro.id));
    if (indice >= 0) datos[indice] = nuevoRegistro;
    else datos.push(nuevoRegistro);

    const csv = Papa.unparse(datos);

    await FileSystem.writeAsStringAsync(fileUri, csv);
  } catch (e) {
    console.log("Error dentro de salvarRegistro:", e);
  }
}


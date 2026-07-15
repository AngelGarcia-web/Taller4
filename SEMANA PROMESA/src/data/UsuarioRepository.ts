import { readFile, writeFile } from "fs/promises";
import { Usuario } from "../models/Usuarios";

export class UsuarioRepository {

    private ruta = "./src/data/Usuario.json";

    //Metodo para obtener todos los usuarios
    async obtenerUsuarios(): Promise<Usuario[]> {
        try{
            const datos = await readFile(this.ruta, "utf8");
            return JSON.parse(datos);
        } catch (error) {
            console.error("Error al obtener usuarios:", error);
            return [];
        }
}
//Metodo para guardar|actualizar un usuario
 async guardarUsuario(usuario: Usuario[]): Promise<void> {
    try{
await writeFile(
    this.ruta,
    JSON.stringify(usuario, null, 4)

);
    }catch (error) {
        console.error("Error al guardar usuario:", error);
        throw error;
    }
}
}
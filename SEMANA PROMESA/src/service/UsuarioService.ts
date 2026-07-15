import { UsuarioRepository } from "../data/UsuarioRepository";
import { Usuario } from "../models/Usuarios";

export class UsuarioService {

    private repository = new UsuarioRepository();

    // Listar
    async listar(): Promise<Usuario[]> {
        return await this.repository.obtenerUsuarios();
    }

    // Agregar
    async agregar(usuario: Usuario): Promise<void> {

        try {

            // Validar correo
            const correo = usuario.correo;

            if (
                !correo.endsWith("@gmail.com") &&
                !correo.endsWith("@hotmail.com") &&
                !correo.endsWith("@outlook.com")
            ) {
                throw new Error("Solo se permiten correos Gmail, Hotmail y Outlook.");
            }

            const usuarios = await this.repository.obtenerUsuarios();

            const existe = usuarios.some(u => u.id === usuario.id);

            if (existe) {
                console.log("El usuario con ese ID ya existe.");
                return;
            }

            usuarios.push(usuario);

            await this.repository.guardarUsuario(usuarios);

            console.log("Usuario agregado correctamente.");

        } catch (error: any) {

            console.log(error.message);

        }

    }

    // Buscar
    async buscar(id: number): Promise<Usuario | undefined> {

        const usuarios = await this.repository.obtenerUsuarios();

        return usuarios.find(u => u.id === id);

    }

    // Actualizar
    async actualizar(usuario: Usuario): Promise<void> {

        try {

            const correo = usuario.correo;

            if (
                !correo.endsWith("@gmail.com") &&
                !correo.endsWith("@hotmail.com") &&
                !correo.endsWith("@outlook.com")
            ) {
                throw new Error("Solo se permiten correos Gmail, Hotmail y Outlook.");
            }

            const usuarios = await this.repository.obtenerUsuarios();

            const indice = usuarios.findIndex(u => u.id === usuario.id);

            if (indice === -1) {

                console.log("Usuario no encontrado.");
                return;

            }

            usuarios[indice] = usuario;

            await this.repository.guardarUsuario(usuarios);

            console.log("Usuario actualizado correctamente.");

        } catch (error: any) {

            console.log(error.message);

        }

    }

    // Eliminar
    async eliminar(id: number): Promise<void> {

        try {

            const usuarios = await this.repository.obtenerUsuarios();

            const nuevos = usuarios.filter(u => u.id !== id);

            if (usuarios.length === nuevos.length) {

                console.log("Usuario no encontrado.");
                return;

            }

            await this.repository.guardarUsuario(nuevos);

            console.log("Usuario eliminado correctamente.");

        } catch (error) {

            console.log("Error al eliminar usuario.");

        }

    }

    // Login
    async login(correo: string, contrasena: string): Promise<Usuario | undefined> {

        const usuarios = await this.repository.obtenerUsuarios();

        return usuarios.find(
            u => u.correo === correo && u.contrasena === contrasena
        );

    }

}
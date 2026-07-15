import { Usuario } from "../models/Usuarios";
import { Estado } from "../models/Estado";
import { Rol } from "../models/Rol";
import { UsuarioService } from "../service/UsuarioService";
import { rl } from "../utils/Readline";

const service = new UsuarioService();

export async function menuUsuario() {

    let opcion = 0;

    do {

        console.log("\n===== MENU USUARIOS =====");
        console.log("1. Agregar");
        console.log("2. Listar");
        console.log("3. Buscar");
        console.log("4. Actualizar");
        console.log("5. Eliminar");
        console.log("6. Volver");

        opcion = Number(await rl.question("Opcion: "));

        switch (opcion) {

            case 1:

                try {

                    const id = Number(await rl.question("ID: "));
                    const nombre = await rl.question("Nombre: ");
                    const apellido = await rl.question("Apellido: ");
                    const edad = Number(await rl.question("Edad: "));
                    const correo = await rl.question("Correo: ");
                    const contrasena = await rl.question("Contraseña: ");

                    const rol = (await rl.question("Rol (ADMIN/USUARIO): "))
                        .toUpperCase() as Rol;

                    const estado = (await rl.question("Estado (ACTIVO/INACTIVO/SUSPENDIDO): "))
                        .toUpperCase() as Estado;

                    const usuario = new Usuario(
                        id,
                        nombre,
                        apellido,
                        edad,
                        correo,
                        contrasena,
                        rol,
                        estado
                    );

                    await service.agregar(usuario);

                } catch (error: any) {

                    console.log(error.message);

                }

                break;

            case 2:

                const usuarios = await service.listar();

                console.table(usuarios);

                break;

            case 3:

                const idBuscar = Number(await rl.question("ID: "));

                const usuario = await service.buscar(idBuscar);

                if (usuario) {

                    console.table([usuario]);

                } else {

                    console.log("Usuario no encontrado.");

                }

                break;

            case 4:

                try {

                    const id = Number(await rl.question("ID: "));
                    const nombre = await rl.question("Nombre: ");
                    const apellido = await rl.question("Apellido: ");
                    const edad = Number(await rl.question("Edad: "));
                    const correo = await rl.question("Correo: ");
                    const contrasena = await rl.question("Contraseña: ");

                    const rol = (await rl.question("Rol (ADMIN/USUARIO): "))
                        .toUpperCase() as Rol;

                    const estado = (await rl.question("Estado (ACTIVO/INACTIVO/SUSPENDIDO): "))
                        .toUpperCase() as Estado;

                    const usuario = new Usuario(
                        id,
                        nombre,
                        apellido,
                        edad,
                        correo,
                        contrasena,
                        rol,
                        estado
                    );

                    await service.actualizar(usuario);

                } catch (error: any) {

                    console.log(error.message);

                }

                break;

            case 5:

                const idEliminar = Number(await rl.question("ID: "));

                await service.eliminar(idEliminar);

                break;

            case 6:

                console.log("Regresando...");

                break;

            default:

                console.log("Opción inválida.");

        }

    } while (opcion != 6);

}
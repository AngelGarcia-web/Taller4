import { rl } from "../utils/Readline";
import { UsuarioService } from "../service/UsuarioService";
import { menuUsuario } from "./MenuUsuario";
import { menuProducto } from "./MenuProducto";
import { menuVenta } from "./MenuVenta";

const service = new UsuarioService();

export async function menuPrincipal() {

    console.log("========== LOGIN ==========");

    const correo = await rl.question("Correo: ");
    const contrasena = await rl.question("Contraseña: ");

    const usuario = await service.login(correo, contrasena);

    if (!usuario) {

        console.log("Correo o contraseña incorrectos.");
        rl.close();
        return;

    }

    console.log("\nBienvenido " + usuario.nombre);

    let opcion = 0;

    do {

        console.log("\n====== MENU PRINCIPAL ======");
        console.log("1. Usuarios");
        console.log("2. Productos");
        console.log("3. Ventas");
        console.log("4. Salir");

        opcion = Number(await rl.question("Opcion: "));

        switch (opcion) {

            case 1:

                await menuUsuario();

                break;

            case 2:

                await menuProducto();

                break;

            case 3:

                await menuVenta();

                break;

            case 4:

                console.log("Hasta luego.");
                break;

            default:

                console.log("Opcion incorrecta.");

        }

    } while (opcion != 4);

    rl.close();

}
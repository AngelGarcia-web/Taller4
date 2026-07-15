import { Venta } from "../models/Venta";
import { VentaService } from "../service/VentaService";
import { rl } from "../utils/Readline";

const service = new VentaService();

export async function menuVenta() {

    let opcion = 0;

    do {

        console.log("\n===== MENU VENTAS =====");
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
                    const idUsuario = Number(await rl.question("ID Usuario: "));
                    const idProducto = Number(await rl.question("ID Producto: "));
                    const cantidad = Number(await rl.question("Cantidad: "));
                    const total = Number(await rl.question("Total: "));

                    const venta = new Venta(
                        id,
                        idUsuario,
                        idProducto,
                        cantidad,
                        total
                    );

                    await service.agregar(venta);

                } catch (error: any) {

                    console.log(error.message);

                }

                break;

            case 2:

                const ventas = await service.listar();

                console.table(ventas);

                break;

            case 3:

                const idBuscar = Number(await rl.question("ID: "));

                const venta = await service.buscar(idBuscar);

                if (venta) {

                    console.table([venta]);

                } else {

                    console.log("Venta no encontrada.");

                }

                break;

            case 4:

                try {

                    const id = Number(await rl.question("ID: "));
                    const idUsuario = Number(await rl.question("ID Usuario: "));
                    const idProducto = Number(await rl.question("ID Producto: "));
                    const cantidad = Number(await rl.question("Cantidad: "));
                    const total = Number(await rl.question("Total: "));

                    const venta = new Venta(
                        id,
                        idUsuario,
                        idProducto,
                        cantidad,
                        total
                    );

                    await service.actualizar(venta);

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
import { Producto } from "../models/Producto";
import { ProductoService } from "../service/ProductoService";
import { rl } from "../utils/Readline";

const service = new ProductoService();

export async function menuProducto() {

    let opcion = 0;

    do {

        console.log("\n===== MENU PRODUCTOS =====");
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
                    const descripcion = await rl.question("Descripcion: ");
                    const precio = Number(await rl.question("Precio: "));
                    const stock = Number(await rl.question("Stock: "));

                    const producto = new Producto(
                        id,
                        nombre,
                        descripcion,
                        precio,
                        stock
                    );

                    await service.agregar(producto);

                } catch (error: any) {

                    console.log(error.message);

                }

                break;

            case 2:

                const productos = await service.listar();

                console.table(productos);

                break;

            case 3:

                const idBuscar = Number(await rl.question("ID: "));

                const encontrado = await service.buscar(idBuscar);

                if (encontrado) {

                    console.table([encontrado]);

                } else {

                    console.log("Producto no encontrado.");

                }

                break;

            case 4:

                try {

                    const id = Number(await rl.question("ID: "));
                    const nombre = await rl.question("Nombre: ");
                    const descripcion = await rl.question("Descripcion: ");
                    const precio = Number(await rl.question("Precio: "));
                    const stock = Number(await rl.question("Stock: "));

                    const producto = new Producto(
                        id,
                        nombre,
                        descripcion,
                        precio,
                        stock
                    );

                    await service.actualizar(producto);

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

                console.log("Opcion incorrecta.");

        }

    } while (opcion != 6);

}
import { readFile, writeFile } from "fs/promises";
import { Producto } from "../models/Producto";

export class ProductoRepository {

    private ruta = "./src/data/Producto.json";

    async obtenerProductos(): Promise<Producto[]> {

        try {

            const datos = await readFile(this.ruta, "utf8");
            return JSON.parse(datos);

        } catch (error) {

            console.log("No se pudieron obtener los productos.");
            return [];

        }

    }

    async guardarProductos(productos: Producto[]): Promise<void> {

        try {

            await writeFile(
                this.ruta,
                JSON.stringify(productos, null, 4)
            );

        } catch (error) {

            console.log("Error al guardar productos.");
            throw error;

        }

    }

}
import { readFile, writeFile } from "fs/promises";
import { Venta } from "../models/Venta";

export class VentaRepository {

    private ruta = "./src/data/Venta.json";

    async obtenerVentas(): Promise<Venta[]> {

        try {

            const datos = await readFile(this.ruta, "utf8");
            return JSON.parse(datos);

        } catch (error) {

            console.log("No se pudieron obtener las ventas.");
            return [];

        }

    }

    async guardarVentas(ventas: Venta[]): Promise<void> {

        try {

            await writeFile(
                this.ruta,
                JSON.stringify(ventas, null, 4)
            );

        } catch (error) {

            console.log("Error al guardar ventas.");
            throw error;

        }

    }

}
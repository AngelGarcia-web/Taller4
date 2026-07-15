import { VentaRepository } from "../data/VentaRepository";
import { Venta } from "../models/Venta";

export class VentaService {

    private repository = new VentaRepository();

    // Listar
    async listar(): Promise<Venta[]> {
        return await this.repository.obtenerVentas();
    }

    // Agregar
    async agregar(venta: Venta): Promise<void> {

        try {

            const ventas = await this.repository.obtenerVentas();

            const existe = ventas.some(v => v.id === venta.id);

            if (existe) {
                console.log("Ya existe una venta con ese ID.");
                return;
            }

            ventas.push(venta);

            await this.repository.guardarVentas(ventas);

            console.log("Venta agregada correctamente.");

        } catch (error) {

            console.log("Error al agregar la venta.");

        }

    }

    // Buscar
    async buscar(id: number): Promise<Venta | undefined> {

        const ventas = await this.repository.obtenerVentas();

        return ventas.find(v => v.id === id);

    }

    // Actualizar
    async actualizar(venta: Venta): Promise<void> {

        try {

            const ventas = await this.repository.obtenerVentas();

            const indice = ventas.findIndex(v => v.id === venta.id);

            if (indice === -1) {

                console.log("Venta no encontrada.");
                return;

            }

            ventas[indice] = venta;

            await this.repository.guardarVentas(ventas);

            console.log("Venta actualizada correctamente.");

        } catch (error) {

            console.log("Error al actualizar la venta.");

        }

    }

    // Eliminar
    async eliminar(id: number): Promise<void> {

        try {

            const ventas = await this.repository.obtenerVentas();

            const nuevas = ventas.filter(v => v.id !== id);

            if (ventas.length === nuevas.length) {

                console.log("Venta no encontrada.");
                return;

            }

            await this.repository.guardarVentas(nuevas);

            console.log("Venta eliminada correctamente.");

        } catch (error) {

            console.log("Error al eliminar la venta.");

        }

    }

}
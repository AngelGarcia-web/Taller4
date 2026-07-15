import { ProductoRepository } from "../data/ProductoRepository";
import { Producto } from "../models/Producto";

export class ProductoService {

    private repository = new ProductoRepository();

    // Listar
    async listar(): Promise<Producto[]> {
        return await this.repository.obtenerProductos();
    }

    // Agregar
    async agregar(producto: Producto): Promise<void> {

        try {

            const productos = await this.repository.obtenerProductos();

            const existe = productos.some(p => p.id === producto.id);

            if (existe) {
                console.log("Ya existe un producto con ese ID.");
                return;
            }

            productos.push(producto);

            await this.repository.guardarProductos(productos);

            console.log("Producto agregado correctamente.");

        } catch (error) {

            console.log("Error al agregar producto.");

        }

    }

    // Buscar
    async buscar(id: number): Promise<Producto | undefined> {

        const productos = await this.repository.obtenerProductos();

        return productos.find(p => p.id === id);

    }

    // Actualizar
    async actualizar(producto: Producto): Promise<void> {

        try {

            const productos = await this.repository.obtenerProductos();

            const indice = productos.findIndex(p => p.id === producto.id);

            if (indice === -1) {

                console.log("Producto no encontrado.");
                return;

            }

            productos[indice] = producto;

            await this.repository.guardarProductos(productos);

            console.log("Producto actualizado.");

        } catch (error) {

            console.log("Error al actualizar.");

        }

    }

    // Eliminar
    async eliminar(id: number): Promise<void> {

        try {

            const productos = await this.repository.obtenerProductos();

            const nuevos = productos.filter(p => p.id !== id);

            if (productos.length === nuevos.length) {

                console.log("Producto no encontrado.");
                return;

            }

            await this.repository.guardarProductos(nuevos);

            console.log("Producto eliminado.");

        } catch (error) {

            console.log("Error al eliminar.");

        }

    }

}
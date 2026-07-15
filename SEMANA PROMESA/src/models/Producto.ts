export class Producto {

    constructor(
        public id: number,
        public nombre: string,
        public descripcion: string,
        public precio: number,
        public stock: number
    ) {

        if (precio <= 0) {
            throw new Error("El precio debe ser mayor que 0.");
        }

        if (stock < 0) {
            throw new Error("El stock no puede ser negativo.");
        }

    }

}
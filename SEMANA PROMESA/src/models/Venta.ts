export class Venta {

    constructor(
        public id: number,
        public idUsuario: number,
        public idProducto: number,
        public cantidad: number,
        public total: number
    ) {

        if (cantidad <= 0) {
            throw new Error("La cantidad debe ser mayor que cero.");
        }

        if (total <= 0) {
            throw new Error("El total debe ser mayor que cero.");
        }

    }

}
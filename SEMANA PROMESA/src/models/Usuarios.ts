import { Rol } from "./Rol";
import { Estado } from "./Estado";

export class Usuario {

    constructor(
        public id: number,
        public nombre: string,
        public apellido: string,
        public edad: number,
        public correo: string,
        public contrasena: string,
        public rol: Rol,
        public estado: Estado
    ) {
        this.validarCorreo(correo);
    }

    private validarCorreo(correo: string): void {

        const regex =
            /^[a-zA-Z0-9._%+-]+@(gmail\.com|hotmail\.com|outlook\.com)$/;

        if (!regex.test(correo)) {
            throw new Error(
                "Correo inválido. Solo se permiten Gmail, Hotmail o Outlook."
            );
        }
    }
}
export class Aplicacion {
    constructor(
        public id: number,
        public nombre: string,
        public precio: number,
        public sistemaOperativo: string,
        public calificacion: number,
        public tamano: number,
        public version: string,
        public descargas: number,
    ) {}
}
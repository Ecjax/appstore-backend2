import { Aplicacion } from "./aplicacion";
import { Usuario } from "./usuario";

export class Resena {
  constructor(
    public id: number,
    public usuario: Usuario,
    public aplicacion: Aplicacion,
    public calificacion: number,
    public texto: string,
    public fecha: Date,
  ) {}
}
export class Usuario {
  constructor(
    public nombreUsusrio: string,
    public email: string,
    public password: string,
    public aplicacionesDescargadas: string [],
  ) {}
}
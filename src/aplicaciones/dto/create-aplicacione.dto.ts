import { ApiProperty } from "@nestjs/swagger";

export class CreateAplicacionDto {
  @ApiProperty()
  public nombre: string;

  @ApiProperty()
  public precio: number;

  @ApiProperty()  
  public sistemaOperativo: string;

  @ApiProperty()
  public tamano: number;

  @ApiProperty()
  public version: string;
  
  constructor(
    nombre: string,
    precio: number,
    sistemaOperativo: string,
    tamano: number,
    version: string,
  ) {
    this.nombre = nombre;
    this.precio = precio;
    this.sistemaOperativo = sistemaOperativo;
    this.tamano = tamano;
    this.version = version;
  }
}
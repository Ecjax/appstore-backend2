import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAplicacionDto } from './dto/create-aplicacione.dto';
import { UpdateAplicacionDto } from './dto/update-aplicacione.dto';
import { Aplicacion } from 'src/models/aplicacion';

@Injectable()
export class AplicacionesService {
  private aplicaciones: Aplicacion [] = [];
  private aplicacionesNom: Aplicacion[];

  constructor() {
    this.aplicaciones.push(
      new Aplicacion(1, 'app', 10000, 'Android', 0, 100, '1.0.0', 0),
    );
  }
  
  create(createAplicacionDto: CreateAplicacionDto): Aplicacion {
    const id = this.aplicaciones.length + 1;
    const app = new Aplicacion (
      id, 
      createAplicacionDto.nombre, 
      createAplicacionDto.precio, 
      createAplicacionDto.sistemaOperativo, 
      0, 
      createAplicacionDto.tamano, 
      createAplicacionDto.version, 
      0,
    );
    this.aplicaciones.push (app);
  
    return app;
  }
  
  findAll(): Aplicacion[] {
    return this.aplicaciones;
  }

  obtenerAplicacionPorNombre(nombre: string): Aplicacion[]{
    this.aplicacionesNom =[];
    if(nombre){
      for(let i= 0; i < this.aplicaciones.length; i++){
        if(this.aplicaciones[i].nombre = nombre){
            this.aplicacionesNom.push(this.aplicaciones[i]);
        }
    }
    return this.aplicacionesNom;
}
    return this.aplicaciones;
}

  obtenerAplicacionesPorId(ide: number){
    for (let i=0; i < this.aplicaciones.length; i++){
      if (this.aplicaciones[i].id == ide){
        return this.aplicaciones[i];
      } 
    }
  }
  
  findOne(id: number): Aplicacion {
    const resultado = this.buscar((app: Aplicacion) => app.id === id);
    if (resultado)
      return resultado;
    else
      throw new NotFoundException ();
  }

  buscar(fnMatch: (app: Aplicacion) => Boolean) {
    for (let i=0; i < this.aplicaciones.length; i++){
      const resultado = fnMatch(this.aplicaciones[i]);
      if (resultado) return this.aplicaciones[i];
    }
  }

  update(id: number, UpdateAplicacionDto: UpdateAplicacionDto) {
    return `This action updates a #${id} aplicacione`;
  }

  remove(id: number) {
    return `This action removes a #${id} aplicacione`;
  }
}

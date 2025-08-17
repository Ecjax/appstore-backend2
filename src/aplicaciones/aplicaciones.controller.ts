import { Controller, Get, Post, Body, Patch, Param, Delete, NotFoundException, Query, Res } from '@nestjs/common';
import { AplicacionesService } from './aplicaciones.service';
import { CreateAplicacionDto } from './dto/create-aplicacione.dto';
import { UpdateAplicacionDto } from './dto/update-aplicacione.dto';
import { Aplicacion } from 'src/models/aplicacion';
import { Response } from 'express';

@Controller('aplicaciones')
export class AplicacionesController {
  appService: any;
  constructor(private readonly aplicacionesService: AplicacionesService) {}

  @Post()
  create(@Body() createAplicacionDto: CreateAplicacionDto): Aplicacion {
    return this.aplicacionesService.create(createAplicacionDto);
  }

  @Get()
  findAll(): Aplicacion [] {
    return this.aplicacionesService.findAll();
  }

  @Get(':id')
  obtenerAplicacionesPorId(@Param('id') id: number): Aplicacion {
    const aplicaciones = this.aplicacionesService.obtenerAplicacionesPorId(+id);
      if(aplicaciones){
        return aplicaciones;
      }
      throw NotFoundException;
  }

   @Get(':id')
   findOne(@Param('id') id: string, @Res() res: Response) {
    const resultado = this.aplicacionesService.findOne(+id);
      if(resultado) res.status (200).json (resultado);
      else res.status (404).send ('no se encuentra la app') 
  }

  @Get()
  obtenerAplicacionPorNombre(@Query("nombre") nombre: string):Aplicacion[]{

        return this.appService.obtenerAplicacionPorNombre(nombre);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAplicacionDto: UpdateAplicacionDto) {
    return this.aplicacionesService.update(+id, updateAplicacionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.aplicacionesService.remove(+id);
  }
}

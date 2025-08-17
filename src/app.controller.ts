import { Body, Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

/*@Post()
crearApp(@Body () App : App): void{
    this.appService.crearApp(App);
}*/


  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}

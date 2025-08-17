import { PartialType } from '@nestjs/swagger';
import { CreateAplicacionDto } from './create-aplicacione.dto';

export class UpdateAplicacionDto extends PartialType(CreateAplicacionDto) {}

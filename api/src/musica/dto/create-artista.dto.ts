import { IsString, IsOptional, IsBoolean, IsDateString } from 'class-validator';

export class CreateArtista {
    @IsString()
    nombre: string;

    @IsString()
    @IsOptional()
    pais?: string;

    @IsString()
    @IsOptional()
    genero_musical?: string;

    @IsBoolean()
    @IsOptional()
    activo?: boolean;

    @IsDateString()
    @IsOptional()
    fecha_inicio_carrera?: string;
}

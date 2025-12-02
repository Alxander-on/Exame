import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateCancion {
    @IsNumber()
    id_album: number;

    @IsString()
    titulo: string;

    @IsString()
    @IsOptional()
    duracion?: string;

    @IsNumber()
    @IsOptional()
    reproducciones?: number;

    @IsNumber()
    @IsOptional()
    popularidad?: number;
}
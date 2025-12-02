import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateAlbum {
    @IsNumber()
    id_artista: number;

    @IsString()
    titulo: string;

    @IsNumber()
    @IsOptional()
    año?: number;

    @IsString()
    @IsOptional()
    discografia?: string;

    @IsString()
    @IsOptional()
    genero?: string;
}
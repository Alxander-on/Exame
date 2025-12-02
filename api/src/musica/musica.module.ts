import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MusicaService } from './musica.service';
import { MusicaController } from './musica.controller';
import { Artista } from './entities/artista.entity';
import { Album } from './entities/album.entity';
import { Cancion } from './entities/cancion.entity';

@Module({
    imports: [
    TypeOrmModule.forFeature([Artista, Album, Cancion], 'conexion-postgres'),
    ],
    controllers: [MusicaController],
    providers: [MusicaService],
})
export class MusicaModule {}
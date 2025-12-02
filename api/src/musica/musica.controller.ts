import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ValidationPipe } from '@nestjs/common';
import { MusicaService } from './musica.service';
import { CreateArtista } from './dto/create-artista.dto';
import { CreateAlbum } from './dto/create-album.dto';
import { CreateCancion } from './dto/create-cancion.dto';

@Controller('musica')
export class MusicaController {
    constructor(private readonly musicaService: MusicaService) {}

    @Post('artistas')
    createArtista(@Body(new ValidationPipe()) data: CreateArtista) {
    return this.musicaService.createArtista(data);
    }

    @Get('artistas')
    findAllArtistas(@Query('page') page = 1, @Query('limit') limit = 20) {
    return this.musicaService.findAllArtistas(Number(page), Number(limit));
    }

    @Get('artista/:id')
    findOneArtista(@Param('id') id: number) {
    return this.musicaService.findOneArtista(Number(id));
    }

    @Patch('artista/:id')
    updateArtista(@Param('id') id: number, @Body(new ValidationPipe()) data: Partial<CreateArtista>) {
    return this.musicaService.updateArtista(Number(id), data);
    }

    @Delete('artistas/:id')
    removeArtista(@Param('id') id: number) {
    return this.musicaService.removeArtista(Number(id));
    }


    @Post('albumnes')
    createAlbum(@Body(new ValidationPipe()) data: CreateAlbum) {
    return this.musicaService.createAlbum(data);
    }

    @Get('artistas/:id/albumnes')
    albumsByArtist(@Param('id') id: number) {
    return this.musicaService.findAlbumsByArtista(Number(id));
    }


    @Post('canciones')
    createCancion(@Body(new ValidationPipe()) data: CreateCancion) {
    return this.musicaService.createCancion(data);
    }

    @Get('albumnes/:id/canciones')
    cancionesByAlbum(@Param('id') id: number) {
    return this.musicaService.findCancionesByAlbum(Number(id));
    }

    @Get('canciones/top')
    topCanciones(@Param('limit') limit = 10) {
    return this.musicaService.topCanciones(Number(limit));
    }
}

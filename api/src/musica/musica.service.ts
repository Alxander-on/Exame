import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Artista } from './entities/artista.entity';
import { Album } from './entities/album.entity';
import { Cancion } from './entities/cancion.entity';
import { CreateArtista } from './dto/create-artista.dto';
import { CreateAlbum } from './dto/create-album.dto';
import { CreateCancion } from './dto/create-cancion.dto';

@Injectable()
export class MusicaService {
    constructor(
        @InjectRepository(Artista, 'conexion-postgres')
        private readonly repoArtista: Repository<Artista>,
        @InjectRepository(Album, 'conexion-postgres')
        private readonly repoAlbum: Repository<Album>,
        @InjectRepository(Cancion, 'conexion-postgres')
        private readonly repoCancion: Repository<Cancion>,
    ) {}
    async createArtista(data: CreateArtista) {
        const ent = this.repoArtista.create(data as any);
        return  this.repoArtista.save(ent);
    }

    async findAllArtistas(page = 1, limit = 20){
        const [data, total] = await this.repoArtista
        .createQueryBuilder('a')
        .skip((page - 1) * limit)
        .take(limit)
        .orderBy('a.id_artista', 'ASC')
        .getManyAndCount();

        return { total, page, limit, data };
    }

    async findOneArtista(id: number) {
        const artista = await this.repoArtista.findOne({
            where: { id_artista: id },
            relations: ['albumnes', 'albumnes.canciones'],
        });
        if (!artista) throw new NotFoundException('Artista no encontrado');
        return artista;
    }

    async updateArtista(id: number, data: Partial<CreateArtista>) {
        return this.repoArtista.update(id, data);
    }
    async removeArtista(id: number) {
        return this.repoArtista.delete(id);
    }


    async createAlbum(data: CreateAlbum) {
        const artista = await this.repoArtista.findOneBy({ id_artista: data.id_artista });
        if (!artista) throw new NotFoundException('Artista no encontrado');
        const album = this.repoAlbum.create({ ...data, artista });
        return this.repoAlbum.save(album);
    }
    async findAlbumsByArtista(id_artista: number) {
        return this.repoAlbum.find({ where: { artista: { id_artista } }, relations: ['canciones'] });
    }


    async createCancion(data: CreateCancion) {
        const album = await this.repoAlbum.findOneBy({ id_album: data.id_album });
        if (!album) throw new NotFoundException('Album no encontrado');
        const cancion = this.repoCancion.create({ ...data, album });
        return this.repoCancion.save(cancion);
    }

    async findCancionesByAlbum(id_album: number) {
        return this.repoCancion.find({ where: { album: { id_album } } });
    }
    async topCanciones(limit = 10) {
        return this.repoCancion.find({ order: { reproducciones: 'DESC' }, take: limit });
    }
}
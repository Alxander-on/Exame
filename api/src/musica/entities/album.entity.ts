import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Artista } from './artista.entity';
import { Cancion } from './cancion.entity';

@Entity('Album')
export class Album {
    @PrimaryGeneratedColumn({ name: 'id_album' })
    id_album: number;

    @ManyToOne(() => Artista, (artista) => artista.albumnes, { eager: false })
    @JoinColumn({ name: 'id_artista' })
    artista: Artista;

    @Column()
    titulo: string;

    @Column({ type: 'int', nullable: true })
    año?: number;

    @Column({ nullable: true })
    discografia?: string;

    @Column({ nullable: true })
    genero?: string;

    @OneToMany(() => Cancion, (c) => c.album, { eager: false })
    canciones: Cancion[];
}


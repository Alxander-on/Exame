import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Album } from './album.entity';

@Entity('Artista')
export class Artista {
    @PrimaryGeneratedColumn({ name: 'id_artista' })
    id_artista: number;

    @Column()
    nombre: string;

    @Column({ nullable: true })
    pais: string;

    @Column({ nullable: true })
    genero_musical: string;

    @Column({ type: 'boolean', default: true })
    activo: boolean;

    @Column({ type: 'date', nullable: true })
    fecha_inicio_carrera: Date;

    @OneToMany(() => Album, (album) => album.artista, { eager: false })
    albumnes: Album[];
}
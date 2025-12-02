import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Album } from './album.entity';

@Entity('Cancion')
export class Cancion {
    @PrimaryGeneratedColumn({ name: 'id_cancion' })
    id_cancion: number;

    @ManyToOne(() => Album, (album) => album.canciones, { eager: false })
    @JoinColumn({ name: 'id_album'})
    album: Album;

    @Column()
    titulo: string;

    @Column({ nullable: true })
    duracion: string;

    @Column({ type: 'int', default: 0 })
    reproducciones: number;

    @Column({ type: 'int', default: 0 })
    popularidad: number;
}
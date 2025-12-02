import { useEffect, useState } from "react";
import { MusicApi } from "../api/musicApi";

export interface Artista {
    id_artista: number;
    nombre: string;
    pais?: string;
    genero_musical?: string;
    activo?: boolean;
}
export interface Album {
    id_album: number;
    titulo: string;
    año?: number;
    discografia: string;
    genero?: string;
    id_artista?: number;
}
export interface Cancion {
    id_cancion: number;
    titulo: string;
    duracion?: string;
    reproducciones?: number;
    popularidad?: number;
    id_album?: number;
}

export const useMusicApi = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [listArtistas, setListArtista] = useState<Artista[]>([]);
  const [albumsByArtista, setAlbumsByArtista] = useState<Record<number, Album[]>>({});
  const [cancionesByAlbum, setCancionesByAlbum] = useState<Record<number, Cancion[]>>({});

//Artista w
const loadArtistas = async () => {
  setIsLoading(true);
  try {
    const res = await MusicApi.get('/artistas');

    console.log('DEBUG: /artistas -> res.data =', res?.data);

    const items = (res?.data && res.data.data) ? res.data.data : (Array.isArray(res?.data) ? res.data : []);

    console.log(`DEBUG: loadArtistas -> items.length = ${items.length}`);

    setListArtista(items);
  } catch (e) {
    console.warn('Error cargando artistas', e);
    setListArtista([]);
  } finally {
    setIsLoading(false);
  }
};

  const createArtista = async (data: Partial<Artista>) => {
    try{
      await MusicApi.post('/artistas', data);
        await loadArtistas();
    } catch (e) { 
        console.warn("Error creando artista", e);
        throw e; }
    };

  const updateArtista = async (data: Partial<Artista>) => {
    if (!data.id_artista) throw new Error("Falta id_artista para update");
    try {
      await MusicApi.patch(`/artistas/${data.id_artista}`, data);
      await loadArtistas();
    } catch (e) {
      console.warn("Error actualizando artista", e);
      throw e;
    }
  };

  const deleteArtista = async (id: number) => {
    try {
      await MusicApi.delete(`/artistas/${id}`);
      await loadArtistas();
    } catch (e) {
      console.warn('Error borrando artista', e);
      throw e;
    }
  };

//Albumnes w
const getAlbumsByArtist = async (idArtista: number) => {
    try {
      const res = await MusicApi.get<Album[]>(`/artistas/${idArtista}/albumnes`);
      setAlbumsByArtista(prev => ({ ...prev, [idArtista]: res.data || [] }));
      return res.data || [];
    } catch (e) {
      console.warn("Error cargando albums", e);
      return [];
    }
  };
  const createAlbum = async (payload: Partial<Album>) => {
        await MusicApi.post('/albumnes', payload);
        if (payload.id_artista) await getAlbumsByArtist(payload.id_artista);
    };

    const updateAlbum = async (id_album: number, data: Partial<Album>) => {
      await MusicApi.patch(`/albumnes/${id_album}`, data);
      await loadArtistas();
    };

  const deleteAlbum = async (id_album: number, id_artista?: number) => {
    try {
      await MusicApi.delete(`/albumnes/${id_album}`);
      if (id_artista) await getAlbumsByArtist(id_artista);
    } catch (e) {
      console.warn('Error borrando album', e);
      throw e;
    }
  };

//Canciones w
  const getCancionesByAlbum = async (idAlbum: number) => {
    try {
      const res = await MusicApi.get<Cancion[]>(`/albumnes/${idAlbum}/canciones`);
      setCancionesByAlbum(prev => ({ ...prev, [idAlbum]: res.data || [] }));
      return res.data || [];
    } catch (e) {
      console.warn("Error cargando canciones", e);
      return [];
    }
  };

  // Obtener todos los álbumes (endpoint global)
  const getAllAlbumes = async (): Promise<Album[]> => {
    try {
      const res = await MusicApi.get<{ data?: Album[] } | Album[]>('/albumnes');
      const items = (res?.data && (res.data as any).data) ? (res.data as any).data : (Array.isArray(res.data) ? res.data : []);
      return items;
    } catch (e) {
      console.warn('Error getAllAlbumes', e);
      return [];
    }
  };

  // Obtener todas las canciones (endpoint global)
  const getAllCanciones = async (): Promise<Cancion[]> => {
    try {
      const res = await MusicApi.get<{ data?: Cancion[] } | Cancion[]>('/canciones');
      const items = (res?.data && (res.data as any).data) ? (res.data as any).data : (Array.isArray(res.data) ? res.data : []);
      return items;
    } catch (e) {
      console.warn('Error getAllCanciones', e);
      return [];
    }
  };

  const createCancion = async (payload: Partial<Cancion>) => {
        await MusicApi.post('/canciones', payload);
        if (payload.id_album) await getCancionesByAlbum(payload.id_album);
    };

    const updateCancion = async (id_cancion: number, data: Partial<Cancion>) => {
      await MusicApi.patch(`/canciones/${id_cancion}`, data);
    };

  const deleteCancion = async (id_cancion: number, id_album?: number) => {
      await MusicApi.delete(`/canciones/${id_cancion}`);
      if (id_album) await getCancionesByAlbum(id_album);
  };

  useEffect(() => { loadArtistas(); }, []);
  return {  
    isLoading,
    listArtistas,
    loadArtistas,
    createArtista,
    updateArtista,
    deleteArtista,
    getAlbumsByArtist,
    albumsByArtista,
    createAlbum,
    updateAlbum,
    deleteAlbum,
    getCancionesByAlbum,
    cancionesByAlbum,
    createCancion,
    updateCancion,
    deleteCancion,
    getAllAlbumes,
    getAllCanciones,
    };
};

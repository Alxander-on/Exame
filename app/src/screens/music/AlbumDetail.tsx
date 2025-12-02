import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, Alert } from 'react-native';
import { appTheme } from '../../themes/appTheme';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useMusicApi, Cancion, Album } from '../../hooks/useMusicApi';
import { CancionCard } from '../../components/CancionCard';
import { BtnTouch } from '../../components/BtnTouch';

export const AlbumDetail = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const album: Album | undefined = route.params?.album;
  const { getCancionesByAlbum, createCancion, deleteCancion, deleteAlbum } = useMusicApi();
  const [canciones, setCanciones] = useState<Cancion[]>([]);
  const [tituloNueva, setTituloNueva] = useState('');

  useEffect(() => {
    if (!album?.id_album) {
      setCanciones([]);
      return;
    }
    const load = async () => {
      const res = await getCancionesByAlbum(album.id_album);
      setCanciones(res);
    };
    load();
  }, [album, getCancionesByAlbum]);

  const addSong = async () => {
    if (!tituloNueva?.trim()) {
      Alert.alert('Aviso', 'Ingresa el título de la canción');
      return;
    }
    if (!album?.id_album) {
      Alert.alert('Error', 'Álbum no definido');
      return;
    }
    try {
      await createCancion({ titulo: tituloNueva.trim(), id_album: album.id_album });
      setTituloNueva('');
      const res = await getCancionesByAlbum(album.id_album);
      setCanciones(res);
    } catch (e) {
      console.warn('Error agregando canción', e);
      Alert.alert('Error', 'No se pudo agregar la canción');
    }
  };

  const confirmDeleteSong = (c: Cancion) => {
    Alert.alert('Confirmar', `Borrar canción "${c.titulo}"?`, [
      { text: 'Cancelar' },
      {
        text: 'Borrar',
        style: 'destructive',
        onPress: async () => {
          if (!album?.id_album) return;
          try {
            await deleteCancion(c.id_cancion, album.id_album);
            const res = await getCancionesByAlbum(album.id_album);
            setCanciones(res);
          } catch (e) {
            console.warn('Error borrando canción', e);
            Alert.alert('Error', 'No se pudo borrar la canción');
          }
        },
      },
    ]);
  };

  const confirmDeleteAlbum = () => {
    Alert.alert('Confirmar', `Borrar álbum "${album?.titulo}"?`, [
      { text: 'Cancelar' },
      {
        text: 'Borrar',
        style: 'destructive',
        onPress: async () => {
          if (!album?.id_album) return;
          try {
            await deleteAlbum(album.id_album, album.id_artista);
            navigation.goBack();
          } catch (e) {
            console.warn('Error borrando álbum', e);
            Alert.alert('Error', 'No se pudo borrar el álbum');
          }
        }
      }
    ]);
  };

  return (
    <View style={appTheme.marginGlobal}>
      <View style={{ flexDirection: 'row', justifyContent:'space-between', alignItems:'center' }}>
        <Text style={appTheme.title}>Álbum: {album?.titulo ?? '—'}</Text>
        <View style={{flexDirection:'row'}}>
          <BtnTouch titulo="Volver" color="black" action={() => navigation.goBack()} />
          <BtnTouch titulo="Editar" color="violet" action={() => navigation.navigate('FormAlbum', { album })} />
          <BtnTouch titulo="Borrar" color="pink" action={confirmDeleteAlbum} />
        </View>
      </View>

      <Text style={{ marginTop: 8, fontWeight: '600' }}>Discográfica: {album?.discografia ?? '—'}</Text>
      <Text style={{ color: 'gray' }}>Año: {album?.año ?? '—'}</Text>

      <Text style={[appTheme.title, { marginTop: 12 }]}>Agregar Canción</Text>
      <TextInput
        placeholder="Título nueva canción"
        value={tituloNueva}
        onChangeText={setTituloNueva}
        style={appTheme.input}
      />
      <BtnTouch titulo="Agregar Canción" color="violet" action={addSong} />

      <Text style={[appTheme.title, { marginTop: 12 }]}>Canciones</Text>
      <FlatList
        data={canciones}
        keyExtractor={(c) => `can-${c.id_cancion}`}
        renderItem={({ item }) => (
          <View style={{ paddingVertical: 8 }}>
            <CancionCard cancion={item} />
            <View style={{ flexDirection: 'row', marginTop: 6 }}>
              <BtnTouch titulo="Editar" color="violet" action={() => navigation.navigate('FormCancion', { song: item })} />
              <BtnTouch titulo="Borrar" color="black" action={() => confirmDeleteSong(item)} />
            </View>
          </View>
        )}
        ListEmptyComponent={<Text>No hay canciones</Text>}
      />
    </View>
  );
};
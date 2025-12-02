import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, Alert } from 'react-native';
import { appTheme } from '../../themes/appTheme';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useMusicApi, Album, Artista } from '../../hooks/useMusicApi';
import { AlbumCard } from '../../components/AlbumCard';
import { BtnTouch } from '../../components/BtnTouch';
import { createStackNavigator } from '@react-navigation/stack';

export const ArtistaDetail = () => {
    const route = useRoute<any>();
    const navigation = useNavigation<any>();
    const item: Artista = route.params?.artista;
    const { getAlbumsByArtist, albumsByArtista, createAlbum, updateArtista, deleteArtista } = useMusicApi();
    const [albums, setAlbums] = useState<Album[]>([]);
    const [nombre, setNombre] = useState(item?.nombre || '');

    useEffect(() => {
        if (item?.id_artista) {
            (async () => {
                const res = await getAlbumsByArtist(item.id_artista);
                setAlbums(res);
            })();
        }
    }, [item]);

   const saveArtist = async () => {
    try {
      await updateArtista({ id_artista: item.id_artista, nombre });
      Alert.alert('Guardado', 'Artista actualizado');
      navigation.goBack();
    } catch (e) {
      console.warn('Error guardando artista', e);
      Alert.alert('Error', 'No se pudo guardar el artista');
    }
  };
  
  const confirmDelete = () => {
    Alert.alert('Confirmar', 'Borrar artista?', [
      { text: 'Cancelar' },
      { text: 'Borrar', style: 'destructive', onPress: async () => {
        await deleteArtista(item.id_artista);
        navigation.goBack();
      },
    },
    ]);
  };

  return (
    <View style={appTheme.marginGlobal}>
      <Text style={appTheme.title}>Detalle Artista</Text>
      <TextInput value={nombre} onChangeText={setNombre} style={appTheme.input} />
      <BtnTouch titulo="Guardar Artista" color="violet" action={saveArtist} />
      <BtnTouch titulo="Borrar Artista" color="black" action={confirmDelete} />

      <Text style={[appTheme.title, { marginTop: 12 }]}>Álbumes</Text>
      <FlatList
        data={albums}
        keyExtractor={(a) => `alb-${a.id_album}`}
        renderItem={({ item }) => <AlbumCard album={item} />}
        ListEmptyComponent={<Text>No hay álbumes</Text>}
      />
    </View>
  );
};
import React, { useState } from 'react';
import { View, TextInput, Text, Alert } from 'react-native';
import { appTheme } from '../../themes/appTheme';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useMusicApi, Album } from '../../hooks/useMusicApi';
import { BtnTouch } from '../../components/BtnTouch';

export const FormAlbum = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const album: Album | undefined = route.params?.album;
  const { createAlbum, updateAlbum } = useMusicApi();

  const [titulo, setTitulo] = useState(album?.titulo ?? '');
  const [año, setAño] = useState(album?.año ? String(album.año) : '');
  const [discografia, setDiscografia] = useState(album?.discografia ?? '');
  const [id_artista, setIdArtista] = useState<number | undefined>(album?.id_artista);

  const onSubmit = async () => {
    if (!titulo) return Alert.alert('Validación', 'El título es requerido');
    const payload: Partial<Album> = {
      titulo,
      año: año ? Number(año) : undefined,
      discografia,
      id_artista,
    };
    try {
      if (album && album.id_album) {
        await updateAlbum(album.id_album, payload);
      } else {
        await createAlbum(payload);
      }
      navigation.goBack();
    } catch (e) {
      console.warn('Error guardando álbum', e);
      Alert.alert('Error', 'No se pudo guardar el álbum');
    }
  };

  return (
    <View style={appTheme.marginGlobal}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={appTheme.title}>{album ? 'Editar Álbum' : 'Crear Álbum'}</Text>
        <BtnTouch titulo="Volver" color="black" action={() => navigation.goBack()} />
      </View>

      <TextInput placeholder="Título" value={titulo} onChangeText={setTitulo} style={appTheme.input} />
      <TextInput placeholder="Año" value={año} onChangeText={setAño} style={appTheme.input} keyboardType="numeric" />
      <TextInput placeholder="Discográfica" value={discografia} onChangeText={setDiscografia} style={appTheme.input} />
      <TextInput placeholder="id_artista (opcional)" value={id_artista ? String(id_artista) : ''} onChangeText={t => setIdArtista(t ? Number(t) : undefined)} style={appTheme.input} keyboardType="numeric" />
      <BtnTouch titulo="Guardar" color="violet" action={onSubmit} />
    </View>
  );
};

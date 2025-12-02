import React, { useState } from 'react';
import { View, Text, TextInput, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useMusicApi, Cancion } from '../../hooks/useMusicApi';
import { appTheme } from '../../themes/appTheme';
import { BtnTouch } from '../../components/BtnTouch';

export const FormCancion = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const song: Cancion | undefined = route.params?.song;
  const albumIdFromParams: number | undefined = route.params?.albumId;
  const { createCancion, updateCancion } = useMusicApi();

  const [titulo, setTitulo] = useState(song?.titulo ?? '');
  const [duracion, setDuracion] = useState(song?.duracion ?? '');
  const [id_album, setIdAlbum] = useState<number | undefined>(song?.id_album ?? albumIdFromParams);

  const onSubmit = async () => {
    if (!titulo?.trim()) return Alert.alert('Validación', 'El título es requerido');
    const payload: Partial<Cancion> = { titulo: titulo.trim(), duracion, id_album };
    try {
      if (song && song.id_cancion) {
        await updateCancion(song.id_cancion, payload);
      } else {
        await createCancion(payload);
      }
      navigation.goBack();
    } catch (e) {
      console.warn('Error guardando canción', e);
      Alert.alert('Error', 'No se pudo guardar la canción');
    }
  };

  return (
    <View style={appTheme.marginGlobal}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={appTheme.title}>{song ? 'Editar Canción' : 'Crear Canción'}</Text>
        <BtnTouch titulo="Volver" color="black" action={() => navigation.goBack()} />
      </View>

      <TextInput placeholder="Título" value={titulo} onChangeText={setTitulo} style={appTheme.input} />
      <TextInput placeholder="Duración" value={duracion} onChangeText={setDuracion} style={appTheme.input} />
      <TextInput placeholder="id_album (opcional)" value={id_album ? String(id_album) : ''} onChangeText={t => setIdAlbum(t ? Number(t) : undefined)} style={appTheme.input} keyboardType="numeric" />
      <BtnTouch titulo="Guardar" color="violet" action={onSubmit} />
    </View>
  );
};

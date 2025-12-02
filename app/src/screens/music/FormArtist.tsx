import React, { useState, useEffect } from 'react';
import { View, Text, TextInput } from 'react-native';
import { appTheme } from '../../themes/appTheme';
import { BtnTouch } from '../../components/BtnTouch';
import { useMusicApi, Artista } from '../../hooks/useMusicApi';
import { useNavigation, useRoute } from '@react-navigation/native';

export const FormArtist = ({ route, navigation }: any) => {
  const { artista } = route.params || {};
  const { createArtista, updateArtista } = useMusicApi();

  const [nombre, setNombre] = useState(artista?.nombre ?? '');
  const [pais, setPais] = useState(artista?.pais ?? '');

 const onSubmit = async () => {
    const payload: Partial<Artista> = { nombre, pais, activo: true };
    try {
      if (artista && artista.id_artista && artista.id_artista > 0) {
        await updateArtista({ ...payload, id_artista: artista.id_artista });
      } else {
        await createArtista(payload);
      }
      navigation.goBack();
    } catch (e) {
      console.warn('Error guardando artista', e);
    }
  };

  return (
    <View style={appTheme.marginGlobal}>
      <Text style={appTheme.title}>{artista ? 'Editar artista' : 'Crear artista'}</Text>
      <TextInput placeholder="Nombre" value={nombre} onChangeText={setNombre} style={appTheme.input} />
      <TextInput placeholder="País" value={pais} onChangeText={setPais} style={appTheme.input} />
      <BtnTouch titulo="Guardar" color="violet" action={onSubmit} />
    </View>
  );
};
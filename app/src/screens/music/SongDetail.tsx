import React from 'react';
import { View, Text, Alert } from 'react-native';
import { BtnTouch } from '../../components/BtnTouch';
import { appTheme } from '../../themes/appTheme';
import { useMusicApi, Cancion } from '../../hooks/useMusicApi';

export const SongDetail = ({ route, navigation }: any) => {
  const { song } = route.params as { song: Cancion };
  const { deleteCancion } = useMusicApi();

  const onDelete = () => {
    Alert.alert('Confirmar', `Eliminar "${song.titulo}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: async () => {
        await deleteCancion(song.id_cancion, song.id_album);
        navigation.goBack();
      } }
    ]);
  };

  return (
    <View style={appTheme.marginGlobal}>
      <Text style={appTheme.title}>{song.titulo}</Text>
      <Text>Duración: {song.duracion ?? '—'}</Text>
      <Text>Reproducciones: {song.reproducciones ?? 0}</Text>
      <View style={{flexDirection:'row', marginTop:10}}>
        <BtnTouch titulo="Editar" color="violet" action={() => navigation.navigate('FormCancion', { song })} />
        <BtnTouch titulo="Borrar" color="black" action={onDelete} />
      </View>
    </View>
  );
};
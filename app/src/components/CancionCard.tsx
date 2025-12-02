import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { appTheme } from '../themes/appTheme';
import { useNavigation } from '@react-navigation/native';
import { TouchableOpacity } from 'react-native';

export const CancionCard = ({ cancion }: { cancion: any }) => {
  const navigation = useNavigation<any>();
  return (
    <TouchableOpacity onPress={() => navigation.navigate('SongDetail', { song: cancion })}>
      <View style={[appTheme.card, { padding: 10 }]}>
        <Text style={appTheme.cardTitle}>{cancion.titulo}</Text>
        {cancion.duracion ? <Text style={appTheme.cardSubtitle}>Duración: {cancion.duracion}</Text> : null}
        <Text style={appTheme.cardSmall}>Reproducciones: {cancion.reproducciones ?? 0}</Text>
      </View>
    </TouchableOpacity>
  );
};
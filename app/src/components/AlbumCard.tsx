import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { appTheme } from '../themes/appTheme';
import { useNavigation } from '@react-navigation/native';

export const AlbumCard = ({ album }: { album: any }) => {
    const navigation = useNavigation<any>();
    return (
            <TouchableOpacity onPress={() => navigation.navigate('AlbumDetail', { album })}>
      <View style={[appTheme.card, { padding: 12 }]}>
        <Text style={appTheme.cardTitle}>{album.titulo}</Text>
        {album.año ? <Text style={appTheme.cardSubtitle}>Año: {album.año}</Text> : null}
        {album.discografia ? <Text style={appTheme.cardSmall}>{album.discografia}</Text> : null}
      </View>
    </TouchableOpacity>
    );
};
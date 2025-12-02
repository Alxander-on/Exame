import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { appTheme } from '../themes/appTheme';
import { useNavigation } from '@react-navigation/native';

export const ArtistCard = ({ artista, onPress }: any) => {
    const navigation = useNavigation<any>();

    const handlePress = () => {
        if (typeof onPress === 'function') return onPress();
        // por defecto abrimos el detalle del artista
        navigation.navigate('ArtistaDetail', { artista });
    };

    return (
        <TouchableOpacity onPress={handlePress}>
            <View style={[appTheme.card, { padding: 12 }]}>
                <Text style={appTheme.cardTitle}> {artista.nombre} </Text>
                {artista.pais ? <Text style={appTheme.cardSubtitle}> {artista.pais} </Text> : null}
                {artista.genero_musical ? <Text style={appTheme.cardSmall}> {artista.genero_musical} </Text> : null}
            </View>
        </TouchableOpacity>
    );
};
import React, { useEffect } from 'react';
import { View, Text, FlatList, RefreshControl } from 'react-native';
import { appTheme } from '../../themes/appTheme';
import { useMusicApi, Artista } from '../../hooks/useMusicApi';
import { BtnTouch } from '../../components/BtnTouch';
import { ArtistCard } from '../../components/ArtistCard';

export const ArtistsScreen = ({ navigation }: any) => {
    const { listArtistas, loadArtistas, isLoading } = useMusicApi();

    useEffect(() => {
        loadArtistas();
    }, []);

    return (
    <View style={appTheme.marginGlobal}>
    <View style={appTheme.container}>
    <Text style={appTheme.title}>Artistas</Text>
    <BtnTouch titulo="Crear Artista" color="violet" action={() => navigation.navigate('FormArtist', { id_artista: 0 })} />
    </View>

    <FlatList
    data={listArtistas}
    keyExtractor={(i: Artista) => `a-${i.id_artista}`}
    refreshControl={<RefreshControl refreshing={isLoading} onRefresh={loadArtistas} />}
    renderItem={({item}) => <ArtistCard artista={item} onPress={() => navigation.navigate('ArtistaDetail', { artista: item })} />}
    />
    </View>
    )
}
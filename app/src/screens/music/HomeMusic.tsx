import React, { use, useEffect, useState } from 'react';
import { View, Text, FlatList, RefreshControl, TextInput } from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { appTheme } from '../../themes/appTheme';
import { useMusicApi } from '../../hooks/useMusicApi';
import { ArtistCard } from '../../components/ArtistCard';
import { BtnTouch } from '../../components/BtnTouch';

export const HomeMusic = () => {
  const { isLoading, loadArtistas, listArtistas } = useMusicApi();
  const focused = useIsFocused();
  const navigation = useNavigation<any>();
  const [query, setQuery] = useState('');
  
  useEffect(() => {
    if (focused) {
      loadArtistas();
    }
  }, [focused]);

  const filtered = query
    ? listArtistas.filter(a => a.nombre?.toLowerCase().includes(query.toLowerCase()) || (a.pais || '').toLowerCase().includes(query.toLowerCase()))
    : listArtistas;
  const createArtistaPayload = { id_artista: 0, nombre: '', pais: '', genero_musical: '', activo: true };

   return (
    <View style={appTheme.marginGlobal}>
      <View style={{ marginBottom: 8 }}>
        <TextInput placeholder="Buscar artista o país..." value={query} onChangeText={setQuery} style={appTheme.input} />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => `#${item.id_artista}`}
        ListHeaderComponent={
          <View style={appTheme.container}>
            <Text style={appTheme.title}>Lista de Artistas</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <BtnTouch titulo="Crear Artista" color="violet" action={() => navigation.navigate('FormArtist', { ...createArtistaPayload })} />
              <BtnTouch titulo="Crear Álbum" color="pink" action={() => navigation.navigate('FormAlbum')} />
              <BtnTouch titulo="Crear Canción" color="black" action={() => navigation.navigate('FormCancion')} />
            </View>
          </View>
        }
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={loadArtistas} />}
        renderItem={({ item }) => <ArtistCard artista={item} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};
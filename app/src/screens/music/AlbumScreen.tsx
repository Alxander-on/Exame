import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, RefreshControl, Alert } from 'react-native';
import { appTheme } from '../../themes/appTheme';
import { useMusicApi, Album } from '../../hooks/useMusicApi';
import { BtnTouch } from '../../components/BtnTouch';

export const AlbumsScreen = ({ navigation }: any) => {
  const { getAllAlbumes, deleteAlbum } = useMusicApi();
    const [items, setItems] = useState<Album[]>([]);
    const [loading, setLoading] = useState(false);

    const load = async () => {
        setLoading(true);
        const data = await getAllAlbumes();
        setItems(data);
        setLoading(false);
    };

    useEffect(() => { load(); }, []);

    const onDelete = (a: Album) => {
    Alert.alert('Confirmar', `Borrar album "${a.titulo}" ?`, [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Borrar', style: 'destructive', onPress: async () => {
            await deleteAlbum(a.id_album, a.id_artista);
            load();
        } },
    ]);
};

return (
    <View style={appTheme.marginGlobal}>
      <View style={appTheme.container}>
        <Text style={appTheme.title}>Albumnes</Text>
        <BtnTouch titulo="Crear Album" color="violet" action={() => navigation.navigate('FormAlbum')} />
        <BtnTouch titulo="Volver" color="pink" action={() => navigation.goBack()} />
      </View>


      <FlatList
        data={items}
        keyExtractor={(i)=>`a-${i.id_album}`}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}
        renderItem={({item}) => (
          <View style={{padding:8, borderBottomWidth:1, borderColor:'#eee'}}>
            <Text style={{fontWeight:'600'}}>{item.titulo}</Text>
            <Text style={{color:'gray'}}>{item.discografia} • {item.año ?? '—'}</Text>
            <View style={{flexDirection:'row', marginTop:6}}>
              <BtnTouch titulo="Ver" color="pink" action={() => navigation.navigate('AlbumDetail', { album: item })} />
              <BtnTouch titulo="Editar" color="violet" action={() => navigation.navigate('FormAlbum', { album: item })} />
              <BtnTouch titulo="Borrar" color="black" action={() => onDelete(item)} />
            </View>
          </View>
        )}
      />
    </View>
    );
};

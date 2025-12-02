import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, RefreshControl, Alert } from 'react-native';
import { appTheme } from '../../themes/appTheme';
import { useMusicApi, Cancion } from '../../hooks/useMusicApi';
import { BtnTouch } from '../../components/BtnTouch';

export const SongsScreen = ({ navigation }: any) => {
    const { getAllCanciones, deleteCancion } = useMusicApi();
    const [items, setItems] = useState<Cancion[]>([]);
    const [loading, setLoading] = useState(false);

    const load = async () => {
        setLoading(true);
        const data = await getAllCanciones();
        setItems(data);
        setLoading(false);
    };

    useEffect(() => { load(); }, []);
    const onDelete = (c: Cancion) => {
    Alert.alert('Confirmar', `Borrar canción "${c.titulo}" ?`, [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Borrar', style: 'destructive', onPress: async () => {
            await deleteCancion(c.id_cancion);
            load();
        } },
    ]);
};

return (
    <View style={appTheme.marginGlobal}>
      <View style={appTheme.container}>
        <Text style={appTheme.title}>Canciones</Text>
        <BtnTouch titulo="Crear Canción" color="violet" action={() => navigation.navigate('FormCancion')} />
      </View>

      <FlatList
        data={items}
        keyExtractor={(i)=>`c-${i.id_cancion}`}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}
        renderItem={({item}) => (
          <View style={{padding:8, borderBottomWidth:1, borderColor:'#eee'}}>
            <Text style={{fontWeight:'600'}}>{item.titulo}</Text>
            <Text style={{color:'gray'}}>{item.duracion || '—' } • reproducciones: {item.reproducciones ?? 0}</Text>
            <View style={{flexDirection:'row', marginTop:6}}>
              <BtnTouch titulo="Ver" color="pink" action={() => navigation.navigate('SongDetail', { song: item })} />
              <BtnTouch titulo="Editar" color="violet" action={() => navigation.navigate('FormCancion', { song: item })} />
              <BtnTouch titulo="Borrar" color="black" action={() => onDelete(item)} />
            </View>
          </View>
        )}
      />
    </View>
    );
};
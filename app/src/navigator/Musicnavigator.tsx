// app/src/navigator/Musicnavigator.tsx
import React from 'react';
import { createStackNavigator } from "@react-navigation/stack";

import { HomeMusic } from '../screens/music/HomeMusic';
import { ArtistsScreen } from '../screens/music/ArtistaScreen';  // ajusta si tu archivo se llama ArtistaScreen.tsx
import { FormArtist } from '../screens/music/FormArtist';
import { ArtistaDetail } from '../screens/music/ArtistDetail';
import { FormAlbum } from '../screens/music/FormAlbum';
import { AlbumsScreen } from '../screens/music/AlbumScreen';
import { AlbumDetail } from '../screens/music/AlbumDetail';
import { SongsScreen } from '../screens/music/SongsScreen';
import { SongDetail } from '../screens/music/SongDetail';
import { FormCancion } from '../screens/music/FormCancion';

export type MusicStackParams = {
  HomeMusic: undefined;
  Artists: undefined;
  ArtistaDetail: { artista: any } | undefined;
  FormArtist: { artista?: any } | undefined;
  Albums: undefined;
  AlbumDetail: { album: any } | undefined;
  FormAlbum: { album?: any } | undefined;
  Songs: undefined;
  SongDetail: { song: any } | undefined;
  FormCancion: { song?: any } | undefined;
};

const Stack = createStackNavigator<MusicStackParams>();

export const MusicNavigator: React.FC = () => (
  <Stack.Navigator initialRouteName="HomeMusic" screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HomeMusic" component={HomeMusic} />
    <Stack.Screen name="Artists" component={ArtistsScreen} />
    <Stack.Screen name="ArtistaDetail" component={ArtistaDetail} />
    <Stack.Screen name="FormArtist" component={FormArtist} />

    <Stack.Screen name="Albums" component={AlbumsScreen} />
    <Stack.Screen name="AlbumDetail" component={AlbumDetail} />
    <Stack.Screen name="FormAlbum" component={FormAlbum} />

    <Stack.Screen name="Songs" component={SongsScreen} />
    <Stack.Screen name="SongDetail" component={SongDetail} />
    <Stack.Screen name="FormCancion" component={FormCancion} />
  </Stack.Navigator>
);
import { Platform } from 'react-native';
import axios from "axios";

// Selecciona host según plataforma:
// - en web usamos localhost para que Expo Web acceda al backend local
// - en mobile/emulador usamos la IP LAN del PC (o 10.0.2.2 para AVD Android si fuera necesario)
const HOST = Platform.OS === 'web' ? 'http://localhost:3004' : 'http://192.168.1.24:3004';

export const MusicApi = axios.create({
    baseURL: `${HOST}/musica`
});

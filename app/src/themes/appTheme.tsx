import { StyleSheet } from 'react-native';

export const appTheme = StyleSheet.create({
  marginGlobal: { padding: 12, flex: 1, backgroundColor: '#fff' },
  container: { marginBottom: 12 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#f7f7f7',
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', paddingBottom: 2 },
  cardSubtitle: { fontSize: 13, color: '#666' },
  cardSmall: { fontSize: 12, color: '#999' },
});
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface Props {
  titulo: string;
  color?: 'violet' | 'pink' | 'black';
  action: () => void;
}

export const BtnTouch: React.FC<Props> = ({ titulo, color = 'violet', action }) => {
  const bg = color === 'violet' ? styles.violet : color === 'pink' ? styles.pink : styles.black;
  return (
    <TouchableOpacity style={[styles.btn, bg]} onPress={action}>
      <Text style={styles.text}>{titulo}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  violet: { backgroundColor: '#8A2BE2' },
  pink: { backgroundColor: '#FF69B4' },
  black: { backgroundColor: '#000000' },
  text: { color: '#fff', fontWeight: '600' },
});
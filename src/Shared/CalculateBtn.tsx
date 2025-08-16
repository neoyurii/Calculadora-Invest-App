import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function CalculateBtn() {
  const [disabled, setDisabled] = useState(false);

  return (
    <TouchableOpacity
      style={[styles.container, disabled && styles.disabled]}
      disabled={disabled}
    >
      <Text style={styles.textBtn}>Mais Detalhes</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00CC00',
    borderRadius: 12,
  },
  textBtn: {
    fontSize: 16,
    letterSpacing: 1.2,
    fontWeight: 'bold',
  },
  disabled: {
    backgroundColor: '#505050ff',
  },
});

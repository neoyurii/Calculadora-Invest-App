import { StyleSheet, Text, TextInput, View } from 'react-native';

interface InputProps {
    label: string
}

export default function Input({label}: InputProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={styles.input} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 150,
    height: 80,
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: "#86c98688",
    borderRadius: 6,
  },
  label:{
    fontSize: 14,
    letterSpacing: 1.2,
    fontWeight: "semibold",
  },
  input: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    borderRadius: 6,
    outlineWidth: 1,
    outlineColor: '#00CC00',
    paddingHorizontal: 10,
  },
});

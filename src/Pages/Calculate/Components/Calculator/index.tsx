import { StyleSheet, View } from 'react-native';
import Input from '../../../../Shared/Input';
import CalculateBtn from '../../../../Shared/CalculateBtn';

const inputs = [
  { label: 'Valor Inicial:' },
  { label: 'Aportes Mensais:' },
  { label: 'Taxa De Juros:' },
  { label: 'Tempo:' },
];

export default function Calculator() {
  return (
    <View style={styles.container}>
      <View style={styles.form}>
        {inputs.map((item, index) => {
          return <Input key={index} label={item.label} />;
        })}
        <CalculateBtn/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 300,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: '#00cc0044',
    
  },
  form: {
    flex: 1,
    flexDirection: "row",
    flexWrap: 'wrap',
    justifyContent: "center",
    alignItems: "center",
    rowGap: 20,
    columnGap: 15,
  },
});

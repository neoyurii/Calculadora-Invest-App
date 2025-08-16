import { SafeAreaView, StyleSheet} from 'react-native';
import NavigationContainer from './src/Navigation/NavigationContainer';

function App() {
  return (
    <SafeAreaView style={styles.container}>
      <NavigationContainer/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#F5F5F5',
  }
})

export default App;

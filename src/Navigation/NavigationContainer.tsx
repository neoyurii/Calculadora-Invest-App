import { StyleSheet, View } from 'react-native';
import NavigationBar from './NavigationBar';
import { PageFactory } from './PageFactory';
import Logo from '../Shared/Logo';
import { useNavigation } from './useNavigation';

export default function NavigationContainer() {
  const {currentPage} = useNavigation()
  return (
    <View style={styles.container}>
      <Logo />
      {PageFactory.selectPage(currentPage)}
      <NavigationBar/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    flexDirection: 'column',
    alignItems: 'center',
  },
  page: {
    width: '100%',
    height: '100%',
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
});

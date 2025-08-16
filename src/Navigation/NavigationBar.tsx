import { StyleSheet, View } from 'react-native';
import { Pages } from './PageFactory';
import NavigationTab from './NavigationTab';

export type TabsProps = {
  id: Pages,
  label: string
}

export default function NavigationBar() {
  const tabs: TabsProps[] = [
    { label: 'Calcular', id: 'home' },
    { label: 'Histórico', id: 'historic'},
  ];

  return (
    <View style={styles.container}>
      {tabs.map((item, index) => {
        return <NavigationTab key={index} id={item.id} label={item.label} />;
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 25,
    left: 20,
    right: 20,
    height: 60,
    backgroundColor: '#F5F5F5',
    borderRadius: 24,
    outlineWidth: 4,
    outlineColor: '#00CC00',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',

    // sombra Android
    elevation: 10,

    // sombra iOS
    shadowColor: '#C5C5C5',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  tabs: {
    flex: 1,
    color: '#585858ff',
    alignItems: 'center',
  },
  tabActivate: {
    color: '#00CC00',
    backgroundColor: '#000',
  },
});

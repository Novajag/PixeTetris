import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Button1 from '../component/buttons/button1';



export default function Home( { navigation, route } ) {

  let Idusuarios = route.params?.id ;

  return (
    <View style={styles.container}>
      <Text style={styles.titleHome1}>PixelsTetris</Text>

      <Button1
        text="start"
        class1='btnga'
        onPress={() => { Idusuarios ? navigation.navigate('Game', { id: {Idusuarios} }) : navigation.navigate('Profile', { name: 'Jane' });
}}
      />
      <Button1
        text="Profile"
        onPress={() => {
          navigation.navigate('Profile')
        }}
        class1='btnmd'
      />
      <Button1
        text="exit"
        class1='btnmd'
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#131313ff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  titleHome1 :{
    fontSize:40,
    color: '#c4c4c4ff',
    margin: 60,
  }
});

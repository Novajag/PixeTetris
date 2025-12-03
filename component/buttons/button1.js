import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,  TouchableOpacity } from 'react-native';



export default function Button1({text, onPress, class1}) {
  return (
    <View >
        <TouchableOpacity style={[styles.btn, styles[class1]]} onPress={onPress}>
            <Text style={styles.textBtn}>{text}</Text>
        </TouchableOpacity>
    </View>
  );

  
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: '#ff5757ff',
    alignItems: 'center',
    justifyContent: 'center',
     borderRadius: 30,
     margin:10 ,
  },
  btn100:{
    padding: 10,
    alignItems: 'start',
    width: 400,
    height:50,
  },
  btnga: {
    width: 200,
    height:50,
  },
   btnmd: {
    width: 150,
    height:50,
  },
   btn0: {
    width: 50,
    height:50,
    position: 'relaiteve'
  },

  textBtn: {
    color:'#fff',
    fontSize:20,
  },
});

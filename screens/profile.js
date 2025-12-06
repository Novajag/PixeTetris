import { StatusBar } from 'expo-status-bar';
import React, { useState , useEffect } from 'react';
import { StyleSheet, Text, View, TextInput } from 'react-native';
import  Button1, { Button2 } from '../component/buttons/button1';
import { iniciarSesion } from "../component/sesion/sesion";
import { leerCSV, salvarRegistro, buscarPorId  } from "../dados/dados";




export default function Profile({ navigation }) {
  let Idusuarios;
const [usuarios, setUsuarios] = useState([]);

  const [accionbtn, setAccionbtn ] = useState("abajo");
  const [texto, setTexto] = useState("");

useEffect(() => {
  async function cargar() {
    const datos = await leerCSV(); 
    setUsuarios(datos);
  }
  cargar();
}, []);

  
let conteudo = []; 

if (usuarios && usuarios.length > 0) {

  
  usuarios.forEach((user) => {
    conteudo.push(
      <Button2
        key={user.id}
        text={user.nombre}
        text1={`Nv${user.score}`}
        class1='btn100'
        onPress={() => {
          iniciarSesion(user.id);   
          navigation.navigate('Home');
        }}
      />
    );
  });

} else {


  conteudo = (
    <Text style={styles.mensageProfileNull}>Não existem perfis.</Text>
  );
}


  return (
    <View style={styles.container}>
      <View style={styles.contaierP}>
        {conteudo}
      </View>
      <View style={styles.containerS}>
        <Button1
          text="+"
          class1='btn0'
           onPress={() =>{setAccionbtn('arriba')}}
        />
      </View>
      <View style={[styles.containerInputProfile, styles[accionbtn]]}>
        <View style={styles.containerinput0}>
          <View style={styles.bottomX}>
            <Button1 
            text='X'
            class1='btn0'
              onPress={() =>{setAccionbtn('abajo')
                setTexto(''); 
              }}
          />
          </View>
          <Text style={styles.titleInput}>Novo usuário</Text>
  
        </View>
        <View style={styles.containerinput0}>
          <TextInput
            style={styles.input}
            placeholder="Esceva seu nome"
            placeholderTextColor="#777"
            value={texto}
            onChangeText={setTexto}
          />
        </View>
        <View style={styles.containerinput0}>
          <Button1 
             text='Pront!'
              class1='btnmd'
             onPress={async () => {
              if (texto.trim() === '') return;
              await salvarRegistro({ id: Date.now(), nombre: texto, score: 0 });
              setTexto('');
              setAccionbtn('abajo');
            }}
          />
          
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    justifyContent: 'space-between', 
    backgroundColor: '#131313ff',
    alignItems: 'center',
  },
  containerP: {
    width: '100%',
    flex: 1, 
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },

  containerS: {
    width: '100%',
    height: 200,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  containerInputProfile: {
    width: '100%',
    flex: 1 ,
    height: 300,
    backgroundColor: '#292929ff',
    position: "absolute",
    padding: 30, 
    alignItems: 'center',
  },

  arriba:{
     bottom: 50, 
  },
  abajo: {
     bottom: -300, 
  },

  containerinput0: {
    width: '100%',
    alignItems: 'center',
    padding: 10,
    justifyContent: 'center',
  },
  titleInput: {
    fontSize:25,
    color: '#838282ff'
  },

  input: {
    width: "100%",
    backgroundColor: "#1a1919ff",
    borderRadius: 30,
    padding: 15,
    color: "#c0bfbfff",
    
  },
  bottomX: {
    position: 'absolute',
    right: -16,
    top: -15,    
  },
  mensageProfileNull: {
    color: '#3d3d3dff',
    padding: 20,
    fontSize: 20,
  }

});

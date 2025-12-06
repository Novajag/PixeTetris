import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Button1 from '../component/buttons/button1';
import { TetrisGame } from '../component/tetrisGame';
import { leerCSV, salvarRegistro,buscarPorId } from "../dados/dados";
import { obtenerSesion } from "../component/sesion/sesion";




export default function Game() {
  const [game] = useState(new TetrisGame());
  const [grid, setGrid] = useState(game.getDisplayGrid());
  const [gameOver, setGameOver] = useState(false);
  const [segundos, setSegundos] = useState(0);
  const [nivel, setNivel] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setSegundos(prev => {
        const nuevo = prev + 1;
        if (nuevo % 100 === 0) { 
          setNivel(prevNivel => prevNivel + 1);
        }
        return nuevo;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  
useEffect(() => {
  const interval = setInterval(() => {
    game.moveDown();
    setGrid(game.getDisplayGrid());

    if (game.gameOver) {
      setGameOver(true);

      (async () => {
        try {
          const jugador = await buscarPorId(obtenerSesion());
          if (!jugador) {
            console.log("Jugador no encontrado");
            return;
          }
          if (jugador.score < nivel) {
              jugador.score = nivel;
              await salvarRegistro(jugador);
              console.log("Score guardado correctamente:", jugador);
          }
       
        } catch (error) {
          console.log("Error al guardar score:", error);
        }
      })();

      clearInterval(interval);
    }

  }, 500);

  return () => clearInterval(interval);
}, [nivel]);



  const handleLeft = () => { game.moveLeft(); setGrid(game.getDisplayGrid()); };
  const handleRight = () => { game.moveRight(); setGrid(game.getDisplayGrid()); };
  const handleDown = () => { game.moveDown(); setGrid(game.getDisplayGrid()); };
  const handleRotate = () => { game.rotatePiece(); setGrid(game.getDisplayGrid()); };

  return (
    <View style={styles.container}>
      
      <View style={styles.containerP}>
        {gameOver ? (
          <Text style={{ color: 'red', fontSize: 24 }}>GAME OVER</Text>
        ) : (
          grid.map((row, i) => (
            <View key={i} style={{ flexDirection: 'row' }}>
              {row.map((cell, j) => (
                <View
                  key={j}
                  style={{
                    width: 30,
                    height: 30,
                    margin: 1,
                    backgroundColor: cell ? cell : '#000',
                    borderWidth: 0.5,
                    borderColor: '#333',
                  }}
                />
              ))}
            </View>
          ))
        )}
      </View>

      <View style={styles.containerS}>
        
        <View style={{ flex: 1, flexDirection: 'column', alignItems: 'center' }}>
          
          <Button1 
          text="↺" class1='btn0' onPress={handleRotate} />
          <View style={{ flex: 2, flexDirection: 'row' }}>
            <Button1 text="<" class1='btn0' onPress={handleLeft} />
            <Button1 text="▼" class1='btn0' onPress={handleDown} />
            <Button1 text=">" class1='btn0' onPress={handleRight} />
          </View>
           <Text style={{ color: '#ffcc00', fontSize: 24, marginBottom: 10 }}>
    Nivel: {nivel}
  </Text>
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
});

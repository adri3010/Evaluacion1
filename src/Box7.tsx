import React from 'react';
import { StyleSheet, View } from 'react-native';

export const Box7Screen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.boxYellow}></View>
      <View style={styles.boxBlue}></View>
      <View style={styles.boxPurple}></View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: 400,
    width: 400,
    backgroundColor: '#83AAD6',
    justifyContent: 'center',
    alignItems: 'center'
  },
  boxBlue: {
    backgroundColor: 'yellow',
    width: 100,
    height: 100,
    borderWidth: 10,
    borderColor: 'white',
    position: 'absolute',
    top: 360,
  right: 150,
  },
  boxPurple: {
    backgroundColor: 'purple',
    width: 100,
    height: 100,
    borderWidth: 10,
    borderColor: 'white',
    position: 'absolute',
    bottom: 550,
    right: 150,
  },
  boxYellow: {
     backgroundColor: 'cyan',
    width: 100,
    height: 100,
    borderWidth: 10,
    borderColor: 'white',
    position: 'absolute',

    bottom: 340,
    right: 150,

  }
});
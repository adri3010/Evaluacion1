import React from 'react';
import { StyleSheet, View } from 'react-native';

export const Box5Screen = () => {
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
    backgroundColor: 'cyan',
    width: 100,
    height: 1000,
    borderWidth: 10,
    borderColor: 'white',
    position: 'absolute',
    top: 0,
  right: 140,
  },
  boxPurple: {
     backgroundColor: 'purple',
    width: 100,
    height: 1000,
    borderWidth: 10,
    borderColor: 'white',
    position: 'absolute',
    top: 0,
  right: 300,
  },
  boxYellow: {
    backgroundColor: 'yellow',
    width: 100,
    height: 1000,
    borderWidth: 10,
    borderColor: 'white',
    position: 'absolute',
    top: 0,
  right: 0,

  }
});
import React from 'react';
import { StyleSheet, View } from 'react-native';

export const Box6Screen = () => {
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
    height: 100,
    width: 400,
    backgroundColor: '#83AAD6',
    justifyContent: 'center',
    alignItems: 'center'
  },
  boxBlue: {
    backgroundColor: 'purple',
    width: 600,
    height: 200,
    borderWidth: 10,
    borderColor: 'white',
    position: 'absolute',
    top: 0,
  right: 0,
  },
  boxPurple: {
    backgroundColor: 'cyan',
    width: 500,
    height: 500,
    borderWidth: 10,
    borderColor: 'white',
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  boxYellow: {
     backgroundColor: 'yellow',
    width: 500,
    height: 400,
    borderWidth: 10,
    borderColor: 'white',
    position: 'absolute',
    bottom: 0,
    right: 0,
    top: 10,

  }
});
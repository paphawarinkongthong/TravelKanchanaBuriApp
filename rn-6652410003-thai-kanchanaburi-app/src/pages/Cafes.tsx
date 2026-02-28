
import React from 'react'
import { View, Text, StyleSheet } from 'react-native'

const Cafes = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cafes Screen</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold'
  }
})

export default Cafes


import React from 'react'
import { View, Text, Image, Pressable, StyleSheet } from 'react-native'

interface Props {
  title: string
  description: string
  imageUrl: string
  onPress: () => void
}

const PlaceCard: React.FC<Props> = ({ title, description, imageUrl, onPress }) => {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: imageUrl }} style={styles.image} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 3
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 8
  },
  description: {
    fontSize: 14,
    marginTop: 4
  }
})

export default PlaceCard

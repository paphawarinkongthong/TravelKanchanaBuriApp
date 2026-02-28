
import React, { useState } from 'react'
import { Image } from 'react-native'

interface Props {
  source: string
  fallback: string
  style?: any
}

const ImageWithFallback: React.FC<Props> = ({ source, fallback, style }) => {
  const [error, setError] = useState(false)

  return (
    <Image
      source={{ uri: error ? fallback : source }}
      style={style}
      onError={() => setError(true)}
    />
  )
}

export default ImageWithFallback

import { View, Text } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

const _layout = () => {
  return (
    <Stack 
    screenOption ={{
      headerShown:false
    }}
    />
  )
}

export default _layout
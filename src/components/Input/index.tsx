import React from 'react'
import { TextInput, TextInputProps } from 'react-native'
import { styles } from './styles'

export function Input({ ...props }: TextInputProps) {
  return (
    <TextInput {...props} style={styles.container} placeholderTextColor="#74798B"/>
  )
}
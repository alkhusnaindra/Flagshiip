import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'

const AppStatusBar = () => {
  const scheme = useColorScheme();
  return (
    <StatusBar
      barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'}
    />
  )
}

export default AppStatusBar

const styles = StyleSheet.create({})
import { StyleProp, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';
import React from 'react';
import Colors from '../styles/color';
import Fonts from '../styles/fonts';

interface Props {
  btnText: string;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
}

const PrimaryButton = ({btnText, style, onPress}: Props) => {
  return (
    <TouchableOpacity style={[styles.btn, style]} onPress={onPress}>
      <Text style={styles.btnText}>{btnText}</Text>
    </TouchableOpacity>
  );
};

export default PrimaryButton;

const styles = StyleSheet.create({
  btn: {
    backgroundColor: Colors.secondary,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 24,
  },
  btnText: {
    fontSize: 16,
    fontFamily: Fonts.SpaceGroteskSemiBold,
    color: Colors.primary,
  },
});

import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Fonts from '../styles/fonts';
import Colors from '../styles/color';

const Divider = () => {
  return (
    <View style={styles.dividerRow}>
      <View style={styles.divider} />
      <Text style={styles.dividerText}>Atau masuk dengan</Text>
      <View style={styles.divider} />
    </View>
  );
};

export default Divider;

const styles = StyleSheet.create({
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#ccc',
  },
  dividerText: {
    marginHorizontal: 8,
    fontSize: 14,
    fontFamily: Fonts.SpaceGroteskRegular,
    color: Colors.bodyText,
  },
});

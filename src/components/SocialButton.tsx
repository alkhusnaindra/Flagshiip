import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity } from 'react-native';
import Fonts from '../styles/fonts';

type Props = {
  onPress: () => void;
};

const SocialButton = ({ onPress }: Props) => {
  return (
    <>
      <TouchableOpacity style={styles.socialBtn}>
        <Image
          source={require('../assets/icons/flagshiip-icon-google.png')}
          style={styles.socialIcon}
        />
        <Text style={styles.socialText}>Google</Text>
      </TouchableOpacity>

      {/* Tombol Facebook */}
      <TouchableOpacity style={styles.socialBtn}>
        <Image
          source={require('../assets/icons/flagshiip-icon-fb.png')}
          style={styles.socialIcon}
        />
        <Text style={styles.socialText}>Facebook</Text>
      </TouchableOpacity>
    </>
  );
};

export default SocialButton;

const styles = StyleSheet.create({
  socialBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#4285F4',
      borderRadius: 8,
      paddingVertical: 12,
      justifyContent: 'center',
      marginBottom: 16,
    },
    socialIcon: {
      width: 20,
      height: 20,
      marginRight: 8,
    },
    socialText: {
      fontSize: 14,
      fontFamily: Fonts.SpaceGroteskMedium,
      color: '#232323',
    },
});

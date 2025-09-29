import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Fonts from '../styles/fonts';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';


type Props = {
  navigation: StackNavigationProp<RootStackParamList>;
  headerText: string;
};

const Header = ({navigation, headerText} : Props) => {
  return (
    <View>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('./../../assets/icons/flagshiip-icon-chevron-left.png')}
            style={styles.iconBack}
          />
        </TouchableOpacity>

        <Text style={styles.headerText}>{headerText}</Text>
        <Image
          source={require('./../../assets/icons/flagshiip-icon-chat.png')}
          style={styles.iconBack}
        />
      </View>
      <View style={styles.divider} />
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 24,
    justifyContent: 'space-between',
  },
  iconBack: {
    width: 24,
    height: 24,
  },
  headerText: {
    fontSize: 18,
    fontFamily: Fonts.SpaceGroteskMedium,
    color: '#232323',
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: '#DADADA',
  },
});

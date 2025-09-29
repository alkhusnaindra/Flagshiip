import { Image, StatusBar, StyleSheet, Text, Touchable, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Fonts from '../../styles/fonts';
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '../../styles/color';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types/navigation';
import PrimaryButton from '../../components/PrimaryButton';
import AppStatusBar from '../../components/AppStatusBar';

type OnboardingScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Onboarding'
>;

type Props = {
  navigation: OnboardingScreenNavigationProp;
};

const OnboardingScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.container}>
     <AppStatusBar/>
      <TouchableOpacity onPress={() => navigation.navigate('LoginScreen')}>
        <Text style={styles.headerText}>Masuk</Text>
      </TouchableOpacity>
      <View>
        <Image source={require('./../../assets/images/flagshiip-image-logo.png')}  style={styles.imageLogo}/>
      </View>
      <View>
        <Text style={styles.headingText}>Where Loyalty Becomes an Asset</Text>
        <Text style={styles.descriptionText}>Ubah setiap poin loyalitas menjadi aset berharga yang aman, transparan, dan bisa Anda miliki sepenuhnya.</Text>
      </View>
      <PrimaryButton btnText="Daftar Sekarang" style={{marginTop: 40}} onPress={() => navigation.navigate('RegisterScreen')}/>
    </SafeAreaView>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 36,
    marginTop: 20,
  },
  headerText: {
    fontSize: 16,
    fontFamily: Fonts.SpaceGroteskMedium,
    color: Colors.secondary,
    textAlign: 'right',
  },
  imageLogo: {
    width: 319, 
    height: 286,
    marginTop: 24,
    alignSelf: 'center',
    objectFit: 'contain'
  },
  headingText: {
    fontSize: 32,
    fontFamily: Fonts.SpaceGroteskBold,
    color: Colors.headingText,
    textAlign: 'center',
    marginTop: 24,
  },
  descriptionText: {
    fontSize: 16,
    fontFamily: Fonts.InterRegular,
    color: Colors.bodyText,
    textAlign: 'center',
    marginTop: 24,
    lineHeight: 24
  },
  btnDaftar: {
    backgroundColor: Colors.secondary,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 120,
  },
  btnDaftarText: {
    fontSize: 16,
    fontFamily: Fonts.SpaceGroteskSemiBold,
    color: Colors.primary,
  },
});

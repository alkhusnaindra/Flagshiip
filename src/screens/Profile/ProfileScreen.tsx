import { Image, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Fonts from '../../styles/fonts';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types/navigation';

type OnboardingScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'ProfileScreen'
>;

type Props = {
  navigation: OnboardingScreenNavigationProp;
};

const ProfileScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header Profile */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconBackContainer}
          onPress={() => navigation.goBack()}
        >
          <Image
            source={require('./../../assets/icons/flagshiip-icon-chevron-left.png')}
            style={styles.iconBack}
          />
        </TouchableOpacity>

        <Text style={styles.headerText}>Profile</Text>
      </View>

      <View style={styles.divider} />
      <View style={styles.profileSection}>
        <Image
          source={require('../../assets/images/flagshiip-image-user.png')}
          style={styles.avatar}
        />
        <Text style={styles.name}>Muhammad Taif</Text>
        <Text style={styles.email}>taif1216@gmail.com</Text>
      </View>

      {/* Menu Section */}
      <View style={styles.menuContainer}>
        <View style={styles.menuSection}>
          <ProfileMenuItem
            icon={require('../../assets/icons/flagshiip-icon-user-setting.png')}
            label="Edit akun"
          />
          <ProfileMenuItem
            icon={require('../../assets/icons/flagshiip-icon-setting.png')}
            label="Ganti sandi"
          />
          <ProfileMenuItem
            icon={require('../../assets/icons/flagshiip-icon-help.png')}
            label="Dukungan dan bantuan"
          />
          <ProfileMenuItem
            icon={require('../../assets/icons/flagshiip-icon-enter.png')}
            label="Keluar"
            onPress={() => navigation.navigate('LoginScreen')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const ProfileMenuItem = ({
  icon,
  label,
  onPress,
}: {
  icon: any;
  label: string;
  onPress?: () => void;
}) => {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuLeft}>
        <Image source={icon} style={styles.menuIcon} />
        <Text style={styles.menuLabel}>{label}</Text>
      </View>
      <Image
        source={require('../../assets/icons/flagshiip-icon-chevron-right.png')}
        style={styles.chevron}
      />
    </TouchableOpacity>
  );
};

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
    justifyContent: 'center',
  },
  iconBackContainer: {
    position: 'absolute',
    left: 20,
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
  profileSection: {
    alignItems: 'center',
    marginVertical: 24,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 12,
  },
  name: {
    fontSize: 16,
    fontFamily: Fonts.SpaceGroteskBold,
    color: '#232323',
  },
  email: {
    fontSize: 14,
    fontFamily: Fonts.SpaceGroteskRegular,
    color: '#7C8696',
    marginTop: 4,
  },
  menuContainer: {
    paddingHorizontal: 20,
  },
  menuSection: {
    marginTop: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,

    // shadow (iOS)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,

    // shadow (Android)
    elevation: 2,

    marginBottom: 12,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    width: 20,
    height: 20,
    marginRight: 12,
  },
  menuLabel: {
    fontSize: 14,
    fontFamily: Fonts.SpaceGroteskMedium,
    color: '#232323',
  },
  chevron: {
    width: 16,
    height: 16,
  },
});

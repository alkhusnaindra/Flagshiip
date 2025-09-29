import {
  Image,
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '../../styles/color';
import TabMenu from '../../components/TabMenu';
import { Dimensions } from 'react-native';
import MainCard from '../../components/MainCard';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types/navigation';

const { width, height } = Dimensions.get('window');

type ProfileScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'ProfileScreen'
>;

type Props = {
  navigation: ProfileScreenNavigationProp;
};
const HomeScreen = ({ navigation }: Props) => {
  return (
    <>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        <Image
          source={require('./../../assets/images/flagshiip-image-pattern.png')}
          style={styles.pattern}
          resizeMode="contain"
        />
        <View style={styles.topSection}>
          {/* header */}
          <View style={styles.header}>
            <View style={styles.userSection}>
              <View>
                <TouchableOpacity
                  onPress={() => navigation.navigate('ProfileScreen')}
                >
                  <Image
                    source={require('./../../assets/images/flagshiip-image-user.png')}
                    style={styles.userImage}
                  />
                </TouchableOpacity>
                <Image
                  source={require('./../../assets/icons/flagshiip-icon-profile-menu.png')}
                  style={styles.userMenuIcon}
                />
              </View>
              <Text style={styles.userName}>Leila</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('NotificationScreen')} style={styles.notificationContainer}>
              <Image
                source={require('./../../assets/icons/flagshiip-icon-notification.png')}
                style={styles.notificationIcon}
              />
            </TouchableOpacity>
          </View>
          {/* main card */}
          <MainCard navigation={navigation} />
        </View>

        {/* menus */}
        <View style={styles.bottomSection}>
          <TabMenu />
          <View style={styles.bottomNavBtnContainer}>
            {/* bottom nav */}
            <TouchableOpacity
              style={styles.bottomNavBtnLeft}
              onPress={() => navigation.navigate('ChatbotScreen')}
            >
              <Image
                source={require('../../assets/icons/flagshiip-icon-chatbot.png')}
                style={styles.bottomNavIcon}
              />
              <Text style={[styles.bottomNavText, { color: '#1E1E1E' }]}>
                Chatbot
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.bottomNavBtnRight} onPress={() => navigation.navigate('QrScanScreen')}>
              <Image
                source={require('../../assets/icons/flagshiip-icon-qrcode.png')}
                style={styles.bottomNavIcon}
              />
              <Text style={[styles.bottomNavText, { color: Colors.primary }]}>
                Pindai QR
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.secondary,
  },
  topSection: {
    flex: 3,
    backgroundColor: Colors.secondary,
    paddingHorizontal: 20,
  },
  pattern: {
    width: 319,
    height: 200,
    marginTop: 24,
    alignSelf: 'center',
    objectFit: 'cover',
    position: 'absolute',
    top: 0,
    right: 0,
    zIndex: 9,
  },
  userImage: {
    width: 40,
    height: 40,
    borderRadius: 100,
    alignSelf: 'center',
    objectFit: 'cover',
    top: 0,
    right: 0,
  },
  header: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: height * 0.03,
    zIndex: 99, 
  },
  userSection: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'relative',
  },
  userMenuIcon: {
    width: 14,
    height: 14,
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  userName: {
    fontSize: 16,
    fontFamily: 'SpaceGrotesk-Medium',
    color: Colors.primary,
    marginLeft: 12,
  },
  notificationContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8
  },
  notificationIcon: {
    width: 24,
    height: 24,
  },

  bottomSection: {
    flex: 7,
    backgroundColor: 'white',
    marginTop: -10,
    paddingTop: 40,
  },
  bottomNavBtnContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 32,
    alignItems: 'center',
    marginTop: 40,
    paddingHorizontal: 20,
    paddingVertical: 20,
    position: 'absolute',
    bottom: 0,
    backgroundColor: 'white',
    width: '100%',
    elevation: 10,
  },
  bottomNavBtnLeft: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F2',
    paddingHorizontal: 36,
    paddingVertical: 18,
    borderRadius: 24,
  },
  bottomNavBtnRight: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.secondary,
    borderRadius: 24,
    paddingHorizontal: 36,
    paddingVertical: 18,
  },
  bottomNavIcon: {
    width: 24,
    height: 24,
    marginRight: 8,
  },
  bottomNavText: {
    fontSize: 14,
    fontFamily: 'SpaceGrotesk-Medium',
  },
});

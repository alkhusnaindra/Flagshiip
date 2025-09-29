import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import Colors from '../styles/color';
import Fonts from '../styles/fonts';
import { Dimensions } from 'react-native';

// custom breakpoints
const { width, height } = Dimensions.get('window');

const MainCard = ({ navigation }: any) => {
  return (
    <ImageBackground
      source={require('./../assets/images/flagshiip-image-card.png')}
      style={styles.mainCard}
      resizeMode="contain"
    >
      <View style={styles.cardSection}>
        <View>
          <Text style={styles.reward}>Reward Anda</Text>
          <Text style={styles.rewardValue}>1.450</Text>
        </View>
        {/* btn wallet */}
        <TouchableOpacity
          style={styles.walletBtn}
          onPress={() => navigation.navigate('WalletScreen')}
        >
          <Image
            source={require('./../assets/icons/flagshiip-icon-wallet.png')}
            style={styles.walletIcon}
          />
          <Text style={styles.walletBtnText}>Wallet</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.tokenContainer}>
        <View style={styles.tokenSection}>
          <Text style={styles.tokenText}>Token</Text>
          <Text style={styles.tokenValue}>1.450</Text>
        </View>
        <View>
          <View style={styles.tokenSection}>
            <Text style={styles.tokenText}>NFT</Text>
            <Text style={styles.tokenValue}>3 koleksi</Text>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};

export default MainCard;

const styles = StyleSheet.create({
  mainCard: {
    width: width * 0.9,
    aspectRatio: 343 / 166,
    alignSelf: 'center',
    padding: 20,
    position: 'absolute',
    bottom: -30, 
    zIndex: 10,
  },

  cardSection: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  reward: {
    fontSize: 16,
    fontFamily: Fonts.SpaceGroteskRegular,
    color: Colors.primary,
  },
  rewardValue: {
    fontSize: 32,
    fontFamily: Fonts.SpaceGroteskBold,
    color: Colors.primary,
  },
  walletBtn: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  walletIcon: {
    width: 24,
    height: 24,
    marginRight: 8,
  },
  walletBtnText: {
    fontSize: 12,
    fontFamily: Fonts.SpaceGroteskRegular,
    color: Colors.primary,
  },
  tokenContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 40,
  },
  tokenSection: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  tokenText: {
    fontSize: 14,
    fontFamily: Fonts.SpaceGroteskMedium,
    color: Colors.primary,
  },
  tokenValue: {
    fontSize: 16,
    fontFamily: Fonts.SpaceGroteskBold,
    color: Colors.primary,
  },
});

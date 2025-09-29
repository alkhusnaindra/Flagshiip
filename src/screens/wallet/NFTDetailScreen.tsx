import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Fonts from '../../styles/fonts';

import { Dimensions } from 'react-native';
import Colors from '../../styles/color';

const { width, height } = Dimensions.get('window');

const NFTDetailScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView>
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

        <Text style={styles.headerText}>#001 Starter Badge</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.container}>
        <Image
          source={require('./../../assets/images/flagshiip-image-nft-1.png')}
          style={{ width: '100%', height: 300, marginTop: height * 0.02 }}
          resizeMode="contain"
        />
        <View style={styles.content}>
          <View style={styles.badgeContainer}>
            <Text style={styles.badgeText}>Badge</Text>
          </View>
          <Text style={styles.description}>
            Koleksi edisi terbatas dari CoffeeChain. Hanya 100 NFT tersedia,
            diberikan kepada user yang melakukan pembelian di merchant partner
            pada Agustus 2025.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default NFTDetailScreen;

const styles = StyleSheet.create({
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
  container: {
    paddingHorizontal: 32,
  },
  content: {
    
  },
  badgeContainer: {
    backgroundColor: Colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 24,
    marginBottom: 16,
    marginTop: height * 0.01,
    width: width * 0.2
  },
  badgeText: {
    fontSize: 14,
    fontFamily: Fonts.SpaceGroteskMedium,
    color: Colors.primary,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    fontFamily: Fonts.SpaceGroteskRegular,
    color: '#232323',
  }
});

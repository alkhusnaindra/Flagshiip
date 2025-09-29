import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Fonts from '../../styles/fonts';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types/navigation';
import TabMenu from './components/TabMenu';

type WalletcreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'WalletScreen'
>;

type Props = {
  navigation: WalletcreenNavigationProp;
};

const WalletScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.container}>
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

        <Text style={styles.headerText}>Dompet Saya</Text>
      </View>
      <View style={styles.divider} />

      <View style={{ flex: 1, paddingHorizontal: 20 }}>
        <TabMenu navigation={navigation} />
      </View>
    </SafeAreaView>
  );
};

export default WalletScreen;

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
});

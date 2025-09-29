import { Image, StyleSheet, Text, View, FlatList } from 'react-native';
import React from 'react';
import Fonts from '../../../styles/fonts';

type TokenItem = {
  id: string;
  name: string;
  symbol: string;
  price: string;
  amount: string;
  icon: any; // require image
};

const tokens: TokenItem[] = [
  {
    id: '1',
    name: 'GOMINA',
    symbol: 'GOM',
    price: 'Rp. 93.987',
    amount: '13,4 GOM',
    icon: require('./../../../assets/images/flagshiip-image-token-1.png'),
  },
  {
    id: '2',
    name: 'Bitrum',
    symbol: 'BTR',
    price: 'Rp. 12.500',
    amount: '2,1 BTR',
    icon: require('./../../../assets/images/flagshiip-image-token-1.png'),
  },
  {
    id: '3',
    name: 'Etheris',
    symbol: 'ETH',
    price: 'Rp. 45.300',
    amount: '0,7 ETH',
    icon: require('./../../../assets/images/flagshiip-image-token-1.png'),
  },
];

const Token = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={tokens}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.tokenContainer}>
            {/* Left section */}
            <View style={styles.tokenSection}>
              <Image source={item.icon} style={{ width: 48, height: 48 }} />
              <View>
                <Text
                  style={{ fontFamily: Fonts.SpaceGroteskMedium, fontSize: 14 }}
                >
                  {item.name}
                </Text>
                <Text
                  style={{ fontFamily: Fonts.SpaceGroteskRegular, fontSize: 14 }}
                >
                  {item.symbol}
                </Text>
              </View>
            </View>

            {/* Right section */}
            <View style={styles.tokenLabel}>
              <Text
                style={{ fontFamily: Fonts.SpaceGroteskMedium, fontSize: 14 }}
              >
                {item.price}
              </Text>
              <Text
                style={{ fontFamily: Fonts.SpaceGroteskRegular, fontSize: 14 }}
              >
                {item.amount}
              </Text>
            </View>
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Token;

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    // paddingHorizontal: 32,
  },
  tokenContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  tokenSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tokenLabel: {
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
});

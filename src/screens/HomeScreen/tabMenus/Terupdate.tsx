import { Image, StyleSheet, Text, View, FlatList } from 'react-native';
import React from 'react';
import Fonts from '../../../styles/fonts';

const DATA = [
  {
    id: '1',
    title: 'Klaim ekstra reward minggu ini!',
    description:
      'Scan barcode mulai 1–7 September untuk dapatkan +20% token bonus setiap transaksi.',
    image: require('../../../assets/images/flagshiip-image-party.png'),
  },
  {
    id: '2',
    title: 'Promo spesial akhir bulan 🎉',
    description:
      'Dapatkan cashback 15% untuk semua pembelian di marketplace.',
    image: require('../../../assets/images/flagshiip-image-party.png'),
  },
  {
    id: '3',
    title: 'Hadiah loyalitas untukmu!',
    description: 'Kumpulkan poin dan tukarkan dengan hadiah menarik.',
    image: require('../../../assets/images/flagshiip-image-party.png'),
  },
];

const Terupdate = () => {
  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      {/* Header Row */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={item.image}
            style={styles.imageEvent}
            resizeMode="cover"
          />
          <Text style={styles.title}>{item.title}</Text>
        </View>

        {/* Icon kanan */}
        <View style={styles.iconWrapper}>
          <Image
            source={require('../../../assets/icons/flagshiip-icon-arrow-right.png')}
            style={styles.iconArrow}
            resizeMode="contain"
          />
        </View>
      </View>

      {/* Description */}
      <Text style={styles.description}>{item.description}</Text>
    </View>
  );

  return (
    <FlatList
      data={DATA}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
      style={{ height: '60%' }}
    />
  );
};

export default Terupdate;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,

    // Shadow untuk iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,

    // Elevation untuk Android
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  imageEvent: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
  title: {
    fontSize: 14,
    fontFamily: Fonts.SpaceGroteskBold,
    color: '#232323',
    marginLeft: 12,
    flexShrink: 1,
  },
  iconWrapper: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 6,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  iconArrow: {
    width: 30,
    height: 30,
  },
  description: {
    fontSize: 12,
    fontFamily: Fonts.SpaceGroteskRegular,
    color: '#7C8696',
    marginTop: 8,
  },
});

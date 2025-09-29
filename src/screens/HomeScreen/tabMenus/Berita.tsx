import React from 'react';
import { View, Text, Image, FlatList, StyleSheet } from 'react-native';
import Fonts from '../../../styles/fonts';

const data = [
  {
    id: '1',
    title: 'Event NFT',
    description:
      'Koleksi NFT edisi spesial Hari Kemerdekaan sudah tersedia! Dapatkan dengan melakukan 3 kali scan barcode di bulan ini.',
    image: require('../../../assets/images/flagshiip-image-berita.png'),
  },
  {
    id: '2',
    title: 'Promo Kemerdekaan',
    description:
      'Rayakan kemerdekaan dengan promo menarik hingga 50% untuk pengguna baru.',
    image: require('../../../assets/images/flagshiip-image-berita.png'),
  },
  {
    id: '3',
    title: 'Update Fitur Baru',
    description:
      'Nikmati pengalaman lebih baik dengan fitur terbaru dari Flagshiip.',
    image: require('../../../assets/images/flagshiip-image-berita.png'),
  },
];

const Berita = () => {
  const renderItem = ({ item }: { item: typeof data[0] }) => (
    <View style={styles.card}>
      {/* Gambar */}
      <View style={styles.imageWrapper}>
        <Image source={item.image} style={styles.image} resizeMode="cover" />

        {/* Icon Arrow */}
        <View style={styles.iconWrapper}>
          <Image
            source={require('../../../assets/icons/flagshiip-icon-arrow-right.png')}
            style={styles.iconArrow}
            resizeMode="contain"
          />
        </View>
      </View>

      {/* Konten teks */}
      <View style={styles.textContent}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </View>
  );

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      contentContainerStyle={styles.container}
      style={{height: '70%'}}
    />
  );
};

export default Berita;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 20,

    // Shadow untuk iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,

    // Elevation untuk Android
    elevation: 4,
    overflow: 'hidden',
  },
  imageWrapper: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 140,
  },
  iconWrapper: {
    position: 'absolute',
    top: 10,
    right: 10,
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
  textContent: {
    padding: 14,
  },
  title: {
    fontSize: 16,
    fontFamily: Fonts.SpaceGroteskBold,
    color: '#232323',
    marginBottom: 6,
  },
  description: {
    fontSize: 13,
    fontFamily: Fonts.SpaceGroteskRegular,
    color: '#7C8696',
    lineHeight: 18,
  },
});

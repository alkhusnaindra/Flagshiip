import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TextInput,
  StyleSheet,
} from 'react-native';
import Fonts from '../../../styles/fonts';

const data = [
  {
    id: '1',
    name: 'Gomina Vanila 200ml',
    code: '8999990005542',
    date: '14 Jul 2025 15:00',
    status: 'Berhasil',
    statusColor: '#27AE60',
  },
  {
    id: '2',
    name: 'Avenavit Coklat 100gr',
    code: '8999990005542',
    date: '14 Jul 2025 15:00',
    status: 'Pending',
    statusColor: '#F2C94C',
  },
  {
    id: '3',
    name: 'Emas Batangan 24K',
    code: '8999990005542',
    date: '14 Jul 2025 15:00',
    status: 'Gagal',
    statusColor: '#EB5757',
  },
];

const Riwayat = () => {
  const [search, setSearch] = useState('');

  const filteredData = data.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  const renderItem = ({ item }: { item: (typeof data)[0] }) => (
    <View style={styles.item}>
      {/* Gambar produk */}
      <Image
        source={require('../../../assets/images/flagshiip-image-token-1.png')}
        style={styles.image}
        resizeMode="contain"
      />

      {/* Info produk */}
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.code}>Kode: {item.code}</Text>
      </View>

      {/* Status */}
      <View style={styles.statusWrapper}>
        <Text style={[styles.status, { color: item.statusColor }]}>
          {item.status}
        </Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchWrapper}>
        <Image
          source={require('../../../assets/icons/flagshiip-icon-search.png')}
          style={styles.searchIcon}
          resizeMode="contain"
        />
        <TextInput
          placeholder="Cari produk..."
          placeholderTextColor="#7C8696"
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* List */}
      <FlatList
        data={filteredData}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingVertical: 10 }}
      />
    </View>
  );
};

export default Riwayat;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingHorizontal: 40,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 24, 
    paddingHorizontal: 16,
    borderColor: '#e4e2e2ff',
    backgroundColor: '#fff',
  },

  searchIcon: {
    width: 18,
    height: 18,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 8,
    fontSize: 14,
    fontFamily: Fonts.SpaceGroteskRegular,
    color: '#232323',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  image: {
    width: 40,
    height: 40,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontFamily: Fonts.SpaceGroteskBold,
    color: '#232323',
    marginBottom: 2,
  },
  code: {
    fontSize: 12,
    fontFamily: Fonts.SpaceGroteskRegular,
    color: '#7C8696',
  },
  statusWrapper: {
    alignItems: 'flex-end',
  },
  status: {
    fontSize: 13,
    fontFamily: Fonts.SpaceGroteskBold,
    marginBottom: 2,
  },
  date: {
    fontSize: 11,
    fontFamily: Fonts.SpaceGroteskRegular,
    color: '#7C8696',
  },
});

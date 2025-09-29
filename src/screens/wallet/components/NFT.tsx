import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import Fonts from '../../../styles/fonts';
import Colors from '../../../styles/color';

const nftData = [
  {
    id: '1',
    title: 'Fear Fall badge #2813',
    label: 'badge',
    image: require('../../../assets/images/flagshiip-image-nft-1.png'),
  },
  {
    id: '2',
    title: 'Fear Fall #2813',
    label: 'collectibles',
    image: require('../../../assets/images/flagshiip-image-nft-1.png'),
  },
  {
    id: '3',
    title: 'Fear Fall badge #2813',
    label: 'badge',
    image: require('../../../assets/images/flagshiip-image-nft-1.png'),
  },
  {
    id: '4',
    title: 'Fear Fall #2813',
    label: 'collectibles',
    image: require('../../../assets/images/flagshiip-image-nft-1.png'),
  },
];

type NFTProps = {
  navigation?: any;
};

const NFT = ({ navigation }: NFTProps) => {
  const tabs = ['Semua', 'Badge', 'Collectibles', 'Limited Edition'];
  // const [flatListHeight, setFlatListHeight] = useState(100);
  const [activeTab, setActiveTab] = useState('Semua');

  // filter data berdasarkan tab
  const filteredData =
    activeTab === 'Semua'
      ? nftData
      : nftData.filter(
          item => item.label.toLowerCase() === activeTab.toLowerCase(),
        );

  return (
    <View style={styles.container}>
      {/* Tab Menu */}
      <View style={styles.tabContainer}>
        {tabs.map(tab => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={styles.tabButton}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
            {activeTab === tab && <View style={styles.activeIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* NFT Grid */}
      <FlatList
        data={filteredData}
        keyExtractor={item => item.id}
        numColumns={2}
        style={{ height: '70%' }}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation?.navigate?.('NFTDetailScreen')}
          >
            <Image source={item.image} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.label}>{item.label}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default NFT;

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  tabButton: {
    alignItems: 'center',
    flex: 1,
  },
  tabText: {
    color: '#7C8696',
    fontSize: 12,
    fontFamily: Fonts.SpaceGroteskRegular,
    marginBottom: 4,
  },
  activeTabText: {
    color: Colors.secondary,
    fontFamily: Fonts.SpaceGroteskBold,
  },
  activeIndicator: {
    height: 2,
    width: '100%',
    backgroundColor: Colors.secondary,
    borderRadius: 2,
  },
  card: {
    backgroundColor: '#F8F8F8',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    flex: 1,
    marginHorizontal: 4,
  },
  image: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
  },
  title: {
    fontSize: 12,
    fontFamily: Fonts.SpaceGroteskMedium,
    color: '#232323',
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    fontFamily: Fonts.SpaceGroteskRegular,
    color: '#d23b3b',
  },
});

import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import Fonts from '../../../styles/fonts';
import Token from './Token';
import NFT from './NFT';

import { Dimensions } from 'react-native';
const { width } = Dimensions.get('screen');

const Pasar = ({ navigation }: any) => {
  const [activeTab, setActiveTab] = useState('Token');
  const tabs = ['Semua', 'Token', 'NFT'];

  const renderContent = () => {
    if (activeTab === 'Token') {
      return (
        <View style={{ marginTop: 20 }}>
          <Token />
        </View>
      );
    } else if (activeTab === 'NFT') {
      return <NFT navigation={navigation} />;
    } else if (activeTab === 'Semua') {
      return (
        <ScrollView style={{ height: width * 0.65, paddingBottom: 50 }}>
          <View style={{ gap: 20 }}>
            <Text style={styles.title}>Token</Text>
            <Token />
            <TouchableOpacity
              style={styles.showAllTokenContainer}
              onPress={() => navigation}
            >
              <Text style={styles.showAllTokenText}>Tampilkan Semua</Text>
            </TouchableOpacity>
          </View>
          <View>
            <Text style={styles.title}>NFT</Text>
          </View>
        </ScrollView>
      );
    }
  };

  return (
    <View>
      {/* Tab Menu */}
      <View style={styles.container}>
        {tabs.map(tab => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <View style={{ paddingHorizontal: 20 }}>{renderContent()}</View>
    </View>
  );
};

export default Pasar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#F2F2F2',
    borderRadius: 12,
    padding: 4,
    marginHorizontal: 100,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: 'white',
  },
  tabText: {
    color: '#7C8696',
    fontSize: 12,
    fontFamily: Fonts.SpaceGroteskRegular,
  },
  activeTabText: {
    color: '#232323',
    fontFamily: Fonts.SpaceGroteskBold,
  },
  title: {
    fontSize: 16,
    fontFamily: Fonts.SpaceGroteskBold,
    color: '#232323',
    marginTop: 10,
  },
  showAllTokenContainer: {
    backgroundColor: '#EAEAEA',
    paddingVertical: 16,
    borderRadius: 100,
    alignItems: 'center',
  },
  showAllTokenText: {
    color: '#232323',
    fontSize: 14,
    fontFamily: Fonts.SpaceGroteskRegular,
  },
});

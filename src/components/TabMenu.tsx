import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Colors from '../styles/color';
import Fonts from '../styles/fonts';
import Terupdate from '../screens/HomeScreen/tabMenus/Terupdate';
import Berita from '../screens/HomeScreen/tabMenus/Berita';
import Riwayat from '../screens/HomeScreen/tabMenus/Riwayat';
import Pasar from '../screens/wallet/components/Pasar';

const TabMenu = () => {
  const [activeTab, setActiveTab] = useState('Terupdate');
  const tabs = ['Terupdate', 'Berita', 'Riwayat', 'Pasar'];

  const renderContent = () => {
    switch (activeTab) {
      case 'Terupdate':
        return <Terupdate />;
      case 'Berita':
        return <Berita/>;
      case 'Riwayat':
        return <Riwayat/>;
      case 'Pasar':
        return <Pasar />;
      default:
        return null;
    }
  };

  return (
    <>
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

      <View style={{ marginTop: 20 }}>{renderContent()}</View>
    </>
  );
};

export default TabMenu;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#F2F2F2',
    borderRadius: 8,
    padding: 4,
    paddingHorizontal: 20,
    marginTop: 30,
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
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
    fontWeight: '600',
  },
});

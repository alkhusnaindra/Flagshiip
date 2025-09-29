import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Fonts from '../../../styles/fonts';
import Token from './Token';
import NFT from './NFT';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../types/navigation';

type TabMenuNavigationProp = StackNavigationProp<
  RootStackParamList,
  'WalletScreen'
>;

type Props = {
  navigation: TabMenuNavigationProp;
};

const TabMenu = ({navigation}: Props) => {
  const [activeTab, setActiveTab] = useState('Token');
  const tabs = ['Token', 'NFT'];

  const renderContent = () => {
    if (activeTab === 'Token') {
      return <Token />;
    } else if (activeTab === 'NFT') {
      return <NFT navigation={navigation} />;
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

      <View style={{ marginTop: 20, flex: 1 }}>{renderContent()}</View>
    </>
  );
};

export default TabMenu;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#F2F2F2',
    borderRadius: 12,
    padding: 4,
    marginTop: 30,
    marginHorizontal: 32,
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
  },
});

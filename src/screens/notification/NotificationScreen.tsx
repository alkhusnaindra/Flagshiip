import {
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import Fonts from '../../styles/fonts';
import { RootStackParamList } from '../../types/navigation';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '../../styles/color';

type NotificationScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'ProfileScreen'
>;

type Props = {
  navigation: NotificationScreenNavigationProp;
};

type Notification = {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'success' | 'error';
};

const todayNotifications: Notification[] = [
  {
    id: '1',
    title: 'Selamat datang kembali!',
    message: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    time: '9min ago',
    type: 'success',
  },
  {
    id: '2',
    title: 'Gagal melakukan klaim!',
    message: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    time: '9min ago',
    type: 'error',
  },
];

const yesterdayNotifications: Notification[] = [
  {
    id: '3',
    title: 'Selamat datang kembali!',
    message: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    time: '8min ago',
    type: 'success',
  },
  {
    id: '4',
    title: 'Gagal melakukan klaim!',
    message: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    time: '8min ago',
    type: 'error',
  },
];

const NotificationScreen = ({ navigation }: Props) => {
  const [selectedNotification, setSelectedNotification] =
    useState<Notification | null>(null);

  const renderItem = ({ item }: { item: Notification }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => setSelectedNotification(item)}
    >
      <View style={styles.row}>
        <View
          style={[
            styles.iconWrapper,
            {
              backgroundColor: item.type === 'success' ? '#E8F9F1' : '#FDECEC',
            },
          ]}
        >
          <Image
            source={
              item.type === 'success'
                ? require('./../../assets/icons/flagshiip-icon-notification-success.png')
                : require('./../../assets/icons/flagshiip-icon-notification-failed.png')
            }
            style={styles.icon}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.message}>{item.message}</Text>
        </View>
        <Text style={styles.time}>{item.time}</Text>
      </View>
    </TouchableOpacity>
  );
  return (
    <SafeAreaView style={{ backgroundColor: 'white', flex: 1 }}>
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

        <Text style={styles.headerText}>Notifikasi</Text>
      </View>

      <View style={styles.divider} />

      <FlatList
        ListHeaderComponent={
          <>
            <Text style={styles.sectionTitle}>Hari ini</Text>
            {todayNotifications.map(n => renderItem({ item: n }))}
            <Text style={styles.sectionTitle}>Kemarin</Text>
            {yesterdayNotifications.map(n => renderItem({ item: n }))}
          </>
        }
        data={[]}
        renderItem={null}
        keyExtractor={() => ''}
        style={{paddingHorizontal: 20}}
      />

      {/* Modal Detail */}
      <Modal
        visible={!!selectedNotification}
        animationType="slide"
        transparent
        onRequestClose={() => setSelectedNotification(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={styles.modalHeader}>
                Payment Received
              </Text>
              <Text style={styles.modalTime}>{selectedNotification?.time}</Text>
            </View>
            <Text style={styles.modalMessage}>
              Earn 5% Cashback on Grocery Purchases this Weekend!
            </Text>
            <Text style={styles.modalDescription}>
              Take advantage of our exclusive weekend offer and earn 5% cashback on all your grocery purchases! Whether you’re stocking up on essentials or indulging in your favorite treats, now is the perfect time to enjoy extra savings. With this limited-time promotion, every dollar you spend on groceries will earn you cashback rewards, allowing you to stretch your budget further and make the most of your shopping experience.\n\nMake your weekend grocery shopping even more rewarding by participating in this special offer.`
            </Text>

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setSelectedNotification(null)}
            >
              <Text style={styles.closeBtnText}>Tutup</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default NotificationScreen;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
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
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: Fonts.SpaceGroteskMedium,
    marginVertical: 12,
    color: '#232323',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    width: 44,
    height: 44,
  },
  title: {
    fontSize: 14,
    fontFamily: Fonts.SpaceGroteskMedium,
    color: '#232323',
  },
  message: {
    fontSize: 12,
    color: '#7C8696',
    marginTop: 4,
    fontFamily: Fonts.SpaceGroteskRegular,
  },
  time: {
    fontSize: 12,
    color: '#7C8696',
    marginLeft: 8,
    fontFamily: Fonts.SpaceGroteskRegular,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
  },
  modalHeader: {
    fontSize: 16,
    fontFamily: Fonts.SpaceGroteskMedium,
    color: '#667085',
    marginBottom: 8,
  },
  modalTime: {
    fontSize: 12,
    color: '#667085',
    marginBottom: 16,
  },
  modalMessage: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: Fonts.SpaceGroteskMedium,
    color: '#232323',
  },
  modalDescription: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: Fonts.SpaceGroteskMedium,
    color: '#667085',
    marginTop: 16,
  },
  closeBtn: {
    marginTop: 20,
    backgroundColor: Colors.secondary,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  closeBtnText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: Fonts.SpaceGroteskMedium,
  },
});

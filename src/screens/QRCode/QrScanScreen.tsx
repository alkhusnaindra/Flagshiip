import { StackNavigationProp } from '@react-navigation/stack';
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import {
  Camera,
  useCameraDevice,
  useCodeScanner,
} from 'react-native-vision-camera';
import { RootStackParamList } from '../../types/navigation';
import Colors from '../../styles/color';
import Fonts from '../../styles/fonts';

type QrScanScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'QrScanScreen'
>;

type Props = {
  navigation: QrScanScreenNavigationProp;
};

const QrScanScreen = ({ navigation }: Props) => {
  const device = useCameraDevice('back');
  const [hasPermission, setHasPermission] = useState(false);
  const [qrValue, setQrValue] = useState<string | null>(null);
  const [isTorchOn, setIsTorchOn] = useState(false);

  useEffect(() => {
    (async () => {
      const status = await Camera.requestCameraPermission();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const codeScanner = useCodeScanner({
    codeTypes: ['qr'],
    onCodeScanned: codes => {
      if (codes.length > 0 && !qrValue) {
        setQrValue(codes[0].value || '');
      }
    },
  });

  if (!device)
    return (
      <View style={styles.center}>
        <Text>No Camera Found</Text>
      </View>
    );
  if (!hasPermission)
    return (
      <View style={styles.center}>
        <Text>No Camera Permission</Text>
      </View>
    );

  return (
    <View style={styles.container}>
      {/* Kamera */}
      <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        codeScanner={codeScanner}
        torch={isTorchOn ? 'on' : 'off'}
      />

      {/* Overlay header (flash & close) */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setIsTorchOn(!isTorchOn)}>
          <Image
            source={require('./../../assets/icons/flagshiip-icon-flash.png')}
            style={{ width: 24, height: 24, tintColor: 'white' }}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('./../../assets/icons/flagshiip-icon-close-2.png')}
            style={{ width: 24, height: 24, tintColor: 'white' }}
          />
        </TouchableOpacity>
      </View>

      {/* Overlay frame scanner */}
      <View style={styles.overlay}>
        <View style={styles.scanFrame} />
        <View style={styles.textContainer}>
          <Text style={styles.scanTitle}>Scan QR</Text>
          <Text style={styles.scanSubtitle}>
            Letakkan kode QR di dekat Anda untuk memindai
          </Text>
        </View>
      </View>

      {/* Popup QR terdeteksi */}
      {qrValue && (
        <View style={styles.qrPopup}>
          <View style={styles.qrContainer}>
            <View style={styles.iconCircle}>
              <Image
                source={require('./../../assets/icons/flagshiip-icon-qrcode.png')}
                style={styles.qrIcon}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.qrTitle}>QR terdeteksi!</Text>
              <Text style={styles.qrCode}>Kode: {qrValue}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('HomeScreen')}>
            <Text style={styles.claimText}>Klaim token</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default QrScanScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  header: {
    position: 'absolute',
    top: 40,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 10,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanFrame: {
    width: 220,
    height: 220,
    borderWidth: 3,
    borderColor: '#fff',
    borderRadius: 12,
  },
  textContainer: { marginTop: 20, alignItems: 'center' },
  scanTitle: { fontSize: 18, fontWeight: '600', color: '#fff' },
  scanSubtitle: { fontSize: 14, color: '#ccc', marginTop: 4 },

  qrPopup: {
    position: 'absolute',
    top: '35%',
    alignSelf: 'center',
    backgroundColor: '#fff',
    flexDirection: 'column',
    padding: 16,
    borderRadius: 12,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    width: '80%',
  },
  qrContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 100,
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  qrIcon: { width: 24, height: 24 },
  qrTitle: { fontSize: 14, fontWeight: '700', color: '#1E1E1E' },
  qrCode: { fontSize: 12, color: '#555' },
  claimText: {
    color: Colors.secondary,
    fontFamily: Fonts.SpaceGroteskMedium,
    marginLeft: 8,
    alignSelf: 'flex-end',
  },
});

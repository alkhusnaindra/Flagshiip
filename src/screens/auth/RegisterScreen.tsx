import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types/navigation';
import Colors from '../../styles/color';
import Fonts from '../../styles/fonts';
import SocialButton from '../../components/SocialButton';
import CheckBox from '@react-native-community/checkbox';
import PrimaryButton from '../../components/PrimaryButton';
import Divider from '../../components/Divider';

type RegisterScreenScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'RegisterScreen'
>;

type Props = {
  navigation: RegisterScreenScreenNavigationProp;
};

const RegisterScreen = ({ navigation }: Props) => {
  const [secure, setSecure] = useState(true);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const [remember, setRemember] = useState(false);
  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.navigate('Onboarding')}>
        <Image
          source={require('../../assets/icons/flagshiip-icon-close.png')}
          style={styles.closeIcon}
        />
      </TouchableOpacity>
      <View>
        <Text style={styles.headingText}>Buat akun baru</Text>
      </View>

      <View style={styles.InputSection}>
        {/* Email */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            placeholder="Masukkan email"
            style={[
              styles.textInput,
              focusedInput === 'email' && { borderColor: Colors.secondary },
            ]}
            keyboardType="email-address"
            onFocus={() => setFocusedInput('email')}
            onBlur={() => setFocusedInput(null)}
          />
        </View>

        {/* Password */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <View
            style={[
              styles.passwordWrapper,
              focusedInput === 'password' && {
                borderColor: Colors.secondary,
              },
            ]}
          >
            <TextInput
              placeholder="Masukkan password"
              style={styles.passwordInput}
              secureTextEntry={secure}
              onFocus={() => setFocusedInput('password')}
              onBlur={() => setFocusedInput(null)}
            />
            <TouchableOpacity onPress={() => setSecure(!secure)}>
              <Image
                source={require('../../assets/icons/flagshiip-icon-eye-open.png')}
                style={styles.eyeIcon}
              />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Konfirmasi Password</Text>
          <View
            style={[
              styles.passwordWrapper,
              focusedInput === 'password' && {
                borderColor: Colors.secondary,
              },
            ]}
          >
            <TextInput
              placeholder="Masukkan password"
              style={styles.passwordInput}
              secureTextEntry={secure}
              onFocus={() => setFocusedInput('password')}
              onBlur={() => setFocusedInput(null)}
            />
            <TouchableOpacity onPress={() => setSecure(!secure)}>
              <Image
                source={require('../../assets/icons/flagshiip-icon-eye-open.png')}
                style={styles.eyeIcon}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View>
        {/* Ingatkan saya & Lupa Password */}
        <View style={styles.optionsRow}>
          <View style={styles.rememberRow}>
            <CheckBox
              value={remember}
              onValueChange={setRemember}
              tintColors={{ true: Colors.secondary, false: '#232323' }}
              style={{ marginRight: 4 }}
            />
            <Text style={styles.rememberText}>
              I certify that I’m 18 years of age or older, and I agree to the{' '}
              <Text style={styles.linkText}>User Agreement</Text> and{' '}
              <Text style={styles.linkText}>Privacy Policy</Text>
            </Text>
          </View>
        </View>
        {/* Tombol Masuk */}
        <PrimaryButton btnText="Daftar" onPress={() => navigation.navigate('LoginScreen')}/>

        {/* Divider */}
        <Divider />

        {/* Tombol Google */}
        <SocialButton onPress={() => {}} />
      </View>
    </SafeAreaView>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 32,
    marginTop: 23,
    backgroundColor: '#fff',
  },
  closeIcon: {
    width: 24,
    height: 24,
    marginBottom: 24,
  },
  headingText: {
    fontSize: 22,
    fontFamily: Fonts.SpaceGroteskBold,
    color: '#232323',
  },
  InputSection: {
    marginTop: 32,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontFamily: Fonts.InterMedium,
    color: '#232323',
    marginBottom: 6,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 16,
    fontSize: 14,
    fontFamily: Fonts.SpaceGroteskRegular,
    color: '#232323',
  },
  passwordWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  passwordInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: Fonts.SpaceGroteskRegular,
    color: '#232323',
    paddingVertical: 16,
  },
  eyeIcon: {
    width: 24,
    height: 24,
    tintColor: '#232323',
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  rememberText: {
    flex: 1,
    flexShrink: 1,
    fontSize: 12,
    fontFamily: Fonts.InterRegular,
    color: '#232323',
    lineHeight: 16,
  },
  linkText: {
    color: Colors.secondary,
    fontFamily: Fonts.InterRegular,
  },
  forgotText: {
    fontSize: 14,
    fontFamily: Fonts.InterRegular,
    color: Colors.secondary,
  },
});

import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import Fonts from '../../styles/fonts';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types/navigation';
import Colors from '../../styles/color';
import { SafeAreaView } from 'react-native-safe-area-context';

type ChatbotScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'ChatbotScreen'
>;

type Props = {
  navigation: ChatbotScreenNavigationProp;
};

const ChatbotScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
        >
          <Image
            source={require('./../../assets/icons/flagshiip-icon-chevron-left.png')}
            style={styles.iconBack}
          />
        </TouchableOpacity>

        <Text style={styles.headerText}>Chatbot Flag AI</Text>
        <Image
          source={require('./../../assets/icons/flagshiip-icon-chat.png')}
          style={styles.iconBack}
        />
      </View>
      <View style={styles.divider} />

      <View style={styles.chatContainer}>
        <View style={styles.chatSender}>
          <Text style={[styles.chatText, { color: Colors.primary }]}>Hello ! there</Text>
        </View>
        <View style={styles.chatReceiver}>
          <Text style={styles.chatTextReceiver}>Hello there! How may I assist you today?</Text>
        </View>
      </View>

      {/* Chat input */}
      <View style={styles.inputContainer}>
        <View style={styles.textInputWrapper}>
          <TextInput
            placeholder="Generate a name of ...."
            placeholderTextColor="#7C8696"
            style={styles.textInput}
          />
          <Image
            source={require('./../../assets/icons/flagshiip-icon-mic.png')}
            style={styles.micIcon}
          />
        </View>

        <TouchableOpacity style={styles.sendBtn}>
          <Image
            source={require('./../../assets/icons/flagshiip-icon-send.png')}
            style={styles.sendIcon}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ChatbotScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 24,
    justifyContent: 'space-between',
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
  chatContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginTop: 16,
  },
  chatSender: {
    width: '50%',
    alignSelf: 'flex-end',
    backgroundColor: Colors.secondary,
    padding: 16,
    borderTopEndRadius: 20,
    borderTopStartRadius: 20,
    borderBottomLeftRadius: 20,

  },
  chatReceiver: {
    marginBottom: 12,
    marginTop: 40,
  },
  chatTextReceiver: {
    fontSize: 14,
    fontFamily: Fonts.SpaceGroteskRegular,
    color: '#232323',
    textAlign: 'center',
  },
  chatText: {
    fontSize: 14,
    fontFamily: Fonts.SpaceGroteskRegular,
    color: '#232323',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 12,
    position: 'absolute',
    bottom: 50,
  },
  textInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: Fonts.SpaceGroteskRegular,
    color: '#232323',
  },
  micIcon: {
    width: 24,
    height: 24,
    // tintColor: Colors.primary,
  },
  sendBtn: {
    width: 64,
    height: '100%',
    borderRadius: 100,
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  sendIcon: {
    width: 24,
    height: 24,
  },
});

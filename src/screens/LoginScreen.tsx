import React, { useState } from 'react';
import { View, Text, TextInput, Image, Pressable, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import API from '../Api';
import colors from '../theme/colors';
import theme from '../theme/theme';

const LoginScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const res = await API.post('/login', { username: email, password });

      if (res.data.token) {
        await AsyncStorage.setItem('token', res.data.token);
        navigation.navigate('Scan');
      }
    } catch (err: any) {
      console.error(err.response?.data || err.message);
      Alert.alert('❌ Login Failed', err.response?.data?.error || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.backgroundContainer}>
      <View style={styles.card}>
        {/* <Image source={require('../assets/images/scanner.png')} style={styles.image} /> */}
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to your account</Text>

        <TextInput
          placeholder="Username"
          placeholderTextColor="#888"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#888"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <Pressable
          style={({ pressed }) => [styles.button, pressed && { opacity: 0.8 }]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Log In</Text>
          )}
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  backgroundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f4f7', // A softer, modern background color
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  image: {
    width: 120,
    height: 120,
    marginBottom: 20,
    tintColor: colors.primary, // Using a tint color for a modern feel
    resizeMode: 'contain',
  },
  title: {
    fontSize: 24,
    color: colors.textDark,
    marginBottom: 4,
    fontFamily: theme.fonts.poppinsSemiBold,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 24,
    fontFamily: theme.fonts.poppinsMedium,
  },
  input: {
    width: '100%',
    padding: 14,
    backgroundColor: '#f0f4f7', // Light gray background
    borderRadius: 12, // More rounded corners
    marginBottom: 16,
    color: colors.textDark,
    fontFamily: theme.fonts.poppinsRegular,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 12, // More rounded corners
    width: '100%',
    alignItems: 'center',
    marginTop: 10,

  },
  buttonText: {
    color: '#fff',
    fontFamily: theme.fonts.poppinsSemiBold,
    fontSize: 14,
  },
});

export default LoginScreen;
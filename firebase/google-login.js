// GoogleLogin.js

import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  onAuthStateChanged,
  signInWithCredential,
  GoogleAuthProvider,
  signOut,
} from 'firebase/auth';

WebBrowser.maybeCompleteAuthSession();

// Cấu hình Firebase
const firebaseConfig = {
  apiKey: "AIzaSyC1wvuuvEbj2xdfSgHY8oGxnpO0HgzVrIg",
  authDomain: "testfb-26fc8.firebaseapp.com",
  projectId: "testfb-26fc8",
  storageBucket: "testfb-26fc8.firebasestorage.app",
  messagingSenderId: "262190184642",
  appId: "1:262190184642:web:9fb5e7c06b4bf21eb5635b"
};

// Khởi tạo Firebase app
let app;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}
const auth = getAuth(app);

export default function GoogleLogin() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // Khởi tạo Google OAuth provider với Client ID đúng
  const [request, response, promptAsync] = Google.useAuthRequest({
    expoClientId: '262190184642-1qcef02nnclhohe3trbhunlp3qbr9dri.apps.googleusercontent.com',
    webClientId: '262190184642-1qcef02nnclhohe3trbhunlp3qbr9dri.apps.googleusercontent.com',
    androidClientId: '262190184642-1qcef02nnclhohe3trbhunlp3qbr9dri.apps.googleusercontent.com',
    iosClientId: '262190184642-1qcef02nnclhohe3trbhunlp3qbr9dri.apps.googleusercontent.com',
    scopes: ['profile', 'email'],
  });

  // Lắng nghe phản hồi OAuth
  useEffect(() => {
    if (response?.type === 'success') {
      console.log('OAuth response:', response);
      const { id_token } = response.authentication;
      
      if (id_token) {
        console.log('ID Token received:', id_token.substring(0, 50) + '...');
        const credential = GoogleAuthProvider.credential(id_token);
        
        signInWithCredential(auth, credential)
          .then((userCred) => {
            console.log('Firebase sign-in successful:', userCred.user);
            setUser(userCred.user);
            Alert.alert('Thành công', `Chào mừng ${userCred.user.displayName}`);
          })
          .catch((error) => {
            console.error('Firebase sign-in error:', error);
            Alert.alert('Lỗi', `Không thể đăng nhập Firebase: ${error.message}`);
          });
      } else {
        console.error('No ID token in response');
        Alert.alert('Lỗi', 'Không nhận được token từ Google');
      }
    } else if (response?.type === 'error') {
      console.error('OAuth error:', response.error);
      Alert.alert('Lỗi OAuth', response.error?.message || 'Lỗi đăng nhập Google');
    }
  }, [response]);

  // Lắng nghe thay đổi trạng thái đăng nhập
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      console.log('Auth state changed:', u);
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setUser(null);
      Alert.alert('Thành công', 'Đã đăng xuất');
    } catch (error) {
      console.error('Sign out error:', error);
      Alert.alert('Lỗi', 'Không thể đăng xuất');
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      console.log('Starting Google sign-in...');
      await promptAsync();
    } catch (error) {
      console.error('Google sign-in error:', error);
      Alert.alert('Lỗi', 'Không thể khởi tạo đăng nhập Google');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng nhập Google với Firebase</Text>

      {user ? (
        <View style={styles.userInfo}>
          <Text style={styles.userText}>Xin chào, {user.displayName}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
          <TouchableOpacity onPress={handleSignOut} style={styles.signOutButton}>
            <Text style={styles.buttonText}>Đăng xuất</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity
          disabled={!request || loading}
          onPress={handleGoogleSignIn}
          style={[styles.loginButton, loading && styles.disabledButton]}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Đang đăng nhập...' : 'Đăng nhập Google'}
          </Text>
        </TouchableOpacity>
      )}

      <Text style={styles.note}>
        Sử dụng expo-auth-session{'\n'}
        Client ID: 262190184642-1qcef02nnclhohe3trbhunlp3qbr9dri.apps.googleusercontent.com
      </Text>
    </View>
  );
}

// UI styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  loginButton: {
    backgroundColor: '#4285F4',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginBottom: 15,
  },
  signOutButton: {
    backgroundColor: '#DB4437',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
  },
  disabledButton: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  userInfo: {
    alignItems: 'center',
    width: '100%',
  },
  userText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#28a745',
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  note: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginTop: 20,
    lineHeight: 18,
  },
});

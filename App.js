import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase/config';
import Signup from './firebase/signup';
import './firebase/test-connection'; // Import test connection

const App = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    console.log("App.js: Firebase auth object:", auth);
    
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log("App.js: Auth state changed:", user ? user.email : "No user");
      setUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Hàm đăng ký
  const handleSignUp = async () => {
    if (!email || !password) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Lỗi', 'Mật khẩu phải có ít nhất 6 ký tự');
      return;
    }

    setAuthLoading(true);
    try {
      console.log("App.js: Bắt đầu đăng ký với email:", email);
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      console.log("App.js: Đăng ký thành công:", userCredential.user);
      Alert.alert('Thành công', 'Đăng ký thành công!');
      setEmail('');
      setPassword('');
    } catch (error) {
      console.error("App.js: Lỗi đăng ký:", error);
      let errorMessage = 'Có lỗi xảy ra khi đăng ký';
      
      if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'Email đã được sử dụng';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Email không hợp lệ';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'Mật khẩu quá yếu';
      }
      
      Alert.alert('Lỗi', errorMessage);
    } finally {
      setAuthLoading(false);
    }
  };

  // Hàm đăng nhập
  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin');
      return;
    }

    setAuthLoading(true);
    try {
      console.log("App.js: Bắt đầu đăng nhập với email:", email);
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log("App.js: Đăng nhập thành công:", userCredential.user);
      Alert.alert('Thành công', 'Đăng nhập thành công!');
      setEmail('');
      setPassword('');
    } catch (error) {
      console.error("App.js: Lỗi đăng nhập:", error);
      let errorMessage = 'Email hoặc mật khẩu không đúng';
      
      if (error.code === 'auth/user-not-found') {
        errorMessage = 'Tài khoản không tồn tại';
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Mật khẩu không đúng';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Email không hợp lệ';
      }
      
      Alert.alert('Lỗi', errorMessage);
    } finally {
      setAuthLoading(false);
    }
  };

  // Hàm đăng xuất
  const handleLogout = async () => {
    try {
      await signOut(auth);
      Alert.alert('Thành công', 'Đăng xuất thành công!');
    } catch (error) {
      Alert.alert('Lỗi', 'Có lỗi xảy ra khi đăng xuất');
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Đang tải...</Text>
      </View>
    );
  }

  // Hiển thị component Signup nếu showSignup = true
  if (showSignup) {
    return <Signup />;
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      {user ? (
        <View style={styles.userContainer}>
          <Text style={styles.title}>Chào mừng!</Text>
          <Text style={styles.subtitle}>
            {user.email ? `Email: ${user.email}` : 'Khách'}
          </Text>
          <Text style={styles.userInfo}>
            User ID: {user.uid}
          </Text>
          <Text style={styles.userInfo}>
            Email Verified: {user.emailVerified ? 'Có' : 'Không'}
          </Text>
          
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutButtonText}>Đăng Xuất</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.authContainer}>
          <Text style={styles.title}>Firebase Authentication</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          
          <TextInput
            style={styles.input}
            placeholder="Mật khẩu"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          
          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={[styles.button, styles.loginButton]} 
              onPress={handleLogin}
              disabled={authLoading}
            >
              {authLoading ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text style={styles.buttonText}>Đăng nhập</Text>
              )}
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.button, styles.signupButton]} 
              onPress={handleSignUp}
              disabled={authLoading}
            >
              {authLoading ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text style={styles.buttonText}>Đăng ký</Text>
              )}
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity 
            style={[styles.button, styles.separateSignupButton]} 
            onPress={() => setShowSignup(true)}
          >
            <Text style={styles.buttonText}>Màn hình đăng ký riêng</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  userContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  authContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 10,
    color: '#666',
  },
  userInfo: {
    fontSize: 14,
    marginBottom: 8,
    color: '#333',
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  button: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  loginButton: {
    backgroundColor: '#007AFF',
  },
  signupButton: {
    backgroundColor: '#34C759',
  },
  separateSignupButton: {
    backgroundColor: '#FF9500',
    marginTop: 10,
  },
  logoutButton: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default App;

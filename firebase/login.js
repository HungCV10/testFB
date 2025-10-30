import React from 'react';
import { signInWithEmailAndPassword } from "firebase/auth"; 
import { StyleSheet, Text, View, TextInput, Button, Alert } from "react-native";
import { auth } from "../firebase/config";

export default function Login() {
  const [email, setEmail] = React.useState("test@gmail.com");
  const [password, setPassword] = React.useState("123456");

  const login = async () => {
    console.log("Bắt đầu đăng nhập với email:", email);
    
    // Kiểm tra validation
    if (!email || !password) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin');
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log("Đăng nhập thành công:", userCredential.user);
      Alert.alert('Thành công', 'Đăng nhập thành công!');
      
    } catch (error) {
      console.error("Lỗi đăng nhập:", error);
      let errorMessage = 'Email hoặc mật khẩu không đúng';
      
      if (error.code === 'auth/user-not-found') {
        errorMessage = 'Tài khoản không tồn tại';
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Mật khẩu không đúng';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Email không hợp lệ';
      }
      
      Alert.alert('Lỗi', errorMessage);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng Nhập Firebase</Text>
      
      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        onChangeText={setEmail}
        value={email}
        placeholder="Nhập email"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      
      <Text style={styles.label}>Mật khẩu</Text>
      <TextInput
        style={styles.input}
        onChangeText={setPassword}
        value={password}
        secureTextEntry={true}
        placeholder="Nhập mật khẩu"
      />
      
      <Button title="Đăng Nhập!" onPress={login} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
    alignSelf: 'flex-start',
  },
  input: {
    height: 50,
    width: '100%',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    backgroundColor: '#fff',
    fontSize: 16,
  },
});  
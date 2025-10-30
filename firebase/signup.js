import React from "react";
import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { StyleSheet, Text, View, TextInput, Button, Alert, TouchableOpacity } from "react-native";
import { auth } from "./config";

export default function Signup() {
  const [email, onChangeEmail] = React.useState("test@gmail.com");
  const [password, onChangePassword] = React.useState("123456");

  const createUser = async () => {
    console.log("Bắt đầu đăng ký với email:", email);
    
    // Kiểm tra validation
    if (!email || !password) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Lỗi', 'Mật khẩu phải có ít nhất 6 ký tự');
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      console.log("Đăng ký thành công:", userCredential.user);
      Alert.alert('Thành công', 'Đăng ký thành công!');
      
      // Cập nhật profile
      await updateProfile(auth.currentUser, {
        displayName: "John Smith",
      });
      console.log("Profile đã được cập nhật");
      Alert.alert("Thành công", "Profile đã được cập nhật!");
      
    } catch (error) {
      console.error("Lỗi đăng ký:", error);
      let errorMessage = 'Có lỗi xảy ra khi đăng ký';
      
      if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'Email đã được sử dụng';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Email không hợp lệ';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'Mật khẩu quá yếu';
      }
      
      Alert.alert('Lỗi', errorMessage);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng Ký Firebase</Text>
      
      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        onChangeText={onChangeEmail}
        value={email}
        placeholder="Nhập email"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      
      <Text style={styles.label}>Mật khẩu</Text>
      <TextInput
        style={styles.input}
        onChangeText={onChangePassword}
        value={password}
        secureTextEntry={true}
        placeholder="Nhập mật khẩu (ít nhất 6 ký tự)"
      />
      
      <Button title="Đăng Ký!" onPress={createUser} />
      
      <TouchableOpacity style={styles.backButton}>
        <Text style={styles.backButtonText}>Quay lại App chính</Text>
      </TouchableOpacity>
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
  backButton: {
    marginTop: 20,
    padding: 10,
  },
  backButtonText: {
    color: '#007AFF',
    fontSize: 16,
  },
});

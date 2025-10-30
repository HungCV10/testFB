import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

// Cấu hình Firebase của bạn
// Thay thế thông tin bên dưới bằng thông tin từ Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyC1wvuuvEbj2xdfSgHY8oGxnpO0HgzVrIg",
  authDomain: "testfb-26fc8.firebaseapp.com",
  projectId: "testfb-26fc8",
  storageBucket: "testfb-26fc8.firebasestorage.app",
  messagingSenderId: "262190184642",
  appId: "1:262190184642:web:9fb5e7c06b4bf21eb5635b"
};

// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);

// Khởi tạo Firebase Auth
export const auth = getAuth(app);

// Khởi tạo Google Auth Provider
export const googleProvider = new GoogleAuthProvider();
googleProvider.addScope('email');
googleProvider.addScope('profile');

export default app; 
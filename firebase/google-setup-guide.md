# Hướng dẫn cấu hình Google Sign-In với Firebase

## Bước 1: Cấu hình Firebase Console

### 1.1 Bật Google Sign-In trong Firebase
1. Vào [Firebase Console](https://console.firebase.google.com/)
2. Chọn dự án của bạn
3. Vào **Authentication** > **Sign-in method**
4. Bật **Google** provider
5. Thêm **Web SDK configuration** (Web Client ID)

### 1.2 Lấy Web Client ID
1. Vào **Project Settings** > **General**
2. Cuộn xuống phần **Your apps**
3. Tìm Web app của bạn
4. Copy **Web Client ID**

## Bước 2: Cấu hình Google Cloud Console

### 2.1 Tạo OAuth 2.0 Client ID
1. Vào [Google Cloud Console](https://console.cloud.google.com/)
2. Chọn dự án Firebase của bạn
3. Vào **APIs & Services** > **Credentials**
4. Click **Create Credentials** > **OAuth 2.0 Client IDs**
5. Chọn **Web application**
6. Thêm **Authorized JavaScript origins**:
   - `http://localhost:19006` (cho Expo development)
   - `https://your-app-domain.com` (cho production)

### 2.2 Cấu hình OAuth Consent Screen
1. Vào **OAuth consent screen**
2. Chọn **External** hoặc **Internal**
3. Điền thông tin cần thiết
4. Thêm scopes: `email`, `profile`

## Bước 3: Cài đặt dependencies

```bash
npm install @react-native-google-signin/google-signin
```

## Bước 4: Cấu hình trong code

### 4.1 Cập nhật firebase/config.js
```javascript
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  // ... your config
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
```

### 4.2 Cấu hình Google Sign-In
```javascript
import { GoogleSignin } from '@react-native-google-signin/google-signin';

GoogleSignin.configure({
  webClientId: 'YOUR_WEB_CLIENT_ID', // từ Google Cloud Console
  offlineAccess: true,
});
```

## Bước 5: Sử dụng trong component

```javascript
import { signInWithCredential, GoogleAuthProvider } from 'firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

const signInWithGoogle = async () => {
  try {
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();
    const credential = GoogleAuthProvider.credential(userInfo.idToken);
    const result = await signInWithCredential(auth, credential);
    console.log('Đăng nhập thành công:', result.user);
  } catch (error) {
    console.error('Lỗi đăng nhập Google:', error);
  }
};
```

## Lưu ý quan trọng

1. **Web Client ID**: Phải sử dụng Web Client ID, không phải Android/iOS Client ID
2. **Authorized origins**: Thêm domain của ứng dụng
3. **Scopes**: Đảm bảo có quyền truy cập email và profile
4. **Testing**: Test trên web trước khi deploy mobile

## Troubleshooting

### Lỗi thường gặp:
- `auth/popup-closed-by-user`: Người dùng đóng popup
- `auth/popup-blocked`: Popup bị chặn bởi browser
- `auth/cancelled-popup-request`: Yêu cầu bị hủy

### Giải pháp:
1. Kiểm tra Web Client ID
2. Đảm bảo domain được authorize
3. Cho phép popup trong browser
4. Test trên HTTPS (production) 
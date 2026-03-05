import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView, Platform, Alert, Keyboard } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Import thư viện điều hướng
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// --------------------------------------------------
// 1. COMPONENT: MÀN HÌNH TRANG CHỦ (HOME SCREEN)
// --------------------------------------------------
function HomeScreen() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#e6f7ff' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#007AFF' }}>Chào mừng đến với Trang Chủ!</Text>
      <Text style={{ fontSize: 16, marginTop: 10 }}>Bạn đã đăng nhập thành công.</Text>
    </View>
  );
}

// --------------------------------------------------
// 2. COMPONENT: MÀN HÌNH ĐĂNG NHẬP (SIGN IN SCREEN)
// --------------------------------------------------
// Chú ý: Component này nhận thêm prop 'navigation' để có thể chuyển trang
function SignInScreen({ navigation }) {
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Hàm tự động format khoảng trắng
  const formatPhoneNumber = (value) => {
    const cleaned = ('' + value).replace(/\D/g, '');
    let formatted = cleaned;
    if (cleaned.length > 3 && cleaned.length <= 6) {
      formatted = `${cleaned.slice(0, 3)} ${cleaned.slice(3)}`;
    } else if (cleaned.length > 6 && cleaned.length <= 8) {
      formatted = `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
    } else if (cleaned.length > 8) {
      formatted = `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6, 8)} ${cleaned.slice(8, 10)}`;
    }
    return formatted;
  };

  const handleTextChange = (text) => {
    const formattedText = formatPhoneNumber(text);
    setPhone(formattedText);
    const rawNumber = formattedText.replace(/\s/g, ''); 
    if (rawNumber.length > 0 && rawNumber.length < 10) {
      setErrorMsg('Số điện thoại không đúng định dạng. Vui lòng nhập lại');
    } else {
      setErrorMsg('');
    }
  };

  const handlePress = () => {
    Keyboard.dismiss();
    const rawNumber = phone.replace(/\s/g, '');

    // Nếu số điện thoại sai -> Báo lỗi
    if (rawNumber.length !== 10) {
      Alert.alert('Lỗi', 'Số điện thoại không đúng định dạng. Vui lòng nhập lại');
      return;
    }

    // Nếu HỢP LỆ -> Điều hướng sang màn hình Home
    navigation.navigate('Home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>Đăng nhập</Text>
      </View>
      <View style={styles.bodyContainer}>
        <Text style={styles.title}>Nhập số điện thoại</Text>
        <Text style={styles.description}>Dùng số điện thoại để đăng nhập hoặc đăng ký tài khoản OneHousing Pro</Text>
        <TextInput 
          style={[styles.input, errorMsg ? { borderBottomColor: 'red' } : null]}
          placeholder="Nhập số điện thoại của bạn"
          keyboardType="numeric" 
          placeholderTextColor="#bdbdbd"
          value={phone}
          onChangeText={handleTextChange}
          maxLength={13} 
        />
        {errorMsg !== '' && <Text style={styles.errorText}>{errorMsg}</Text>}
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: phone ? '#0000ff' : '#f2f2f2' }]} 
          onPress={handlePress}
        >
          <Text style={[styles.buttonText, { color: phone ? '#fff' : '#a0a0a0' }]}>Tiếp tục</Text>
        </TouchableOpacity>
      </View>
      <StatusBar style="dark" />
    </SafeAreaView>
  );
}

// --------------------------------------------------
// 3. CẤU HÌNH NAVIGATION & XUẤT APP CHÍNH
// --------------------------------------------------
const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      {/* Đặt SignInScreen làm màn hình đầu tiên khởi chạy */}
      <Stack.Navigator initialRouteName="SignIn">
        <Stack.Screen 
          name="SignIn" 
          component={SignInScreen} 
          options={{ headerShown: false }} // Ẩn thanh tiêu đề mặc định của Navigation cho màn đăng nhập
        />
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Trang chủ' }} // Đặt tên tiêu đề cho màn hình Home
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// --------------------------------------------------
// 4. STYLES
// --------------------------------------------------
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: Platform.OS === 'android' ? 30 : 0 },
  headerContainer: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  headerTitle: { fontSize: 20, fontWeight: 'bold' },
  bodyContainer: { padding: 20, marginTop: 20 },
  title: { fontSize: 22, fontWeight: '500', marginBottom: 10 },
  description: { fontSize: 14, color: '#666', lineHeight: 20, marginBottom: 30 },
  input: { height: 50, fontSize: 18, borderBottomWidth: 1, borderBottomColor: '#e0e0e0', marginBottom: 10 },
  errorText: { color: 'red', marginBottom: 20, fontSize: 14 },
  button: { height: 50, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  buttonText: { fontSize: 16, fontWeight: '500' },
});

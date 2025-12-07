import { router } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { auth } from "../firebaseConfig";
import { storageHelper } from "../storage";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    try {
      setLoading(true);
      const user = await signInWithEmailAndPassword(auth, email, password);
      storageHelper.setString("uid", user.user.uid);
      router.replace("/home");
    } catch (err) {
      console.log(err);
      alert("Login gagal! Periksa email dan password Anda.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.innerContainer}>
          <Image  
            source={require('../welcome.jpeg')} // Pastikan path ini bener
            style={styles.image}
            resizeMode="contain"
          />

          <Text style={styles.title}>Selamat Datang</Text>

          <View style={styles.formContainer}>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              placeholderTextColor="#AAC4F5"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
            />
            <TextInput
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              placeholderTextColor="#AAC4F5"
              style={styles.input}
            />

            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={login}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#AAC4F5" />
              ) : (
                <Text style={styles.buttonText}>Masuk</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.linkContainer}
              onPress={() => router.push("/register")}
            >
              <Text style={styles.linkText}>
                Belum punya akun? <Text style={styles.linkBold}>Daftar sekarang</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// STYLES BARU UNTUK TAMPILAN MOBILE
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF2C6",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  innerContainer: {
    padding: 20,
    justifyContent: 'center'
  },
  image: {
    width: "80%",
    height: 250,
    alignSelf: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#AAC4F5",
    marginBottom: 24,
    textAlign: "center",
    fontFamily: "monospace",
  },
  formContainer: {
    width: '100%',
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#AAC4F5",
    padding: 20,
    alignItems: "center",
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#000000",
    marginBottom: 15,
    width: "100%",
  },
  button: {
    backgroundColor: "#fff",
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
    width: "100%",
    marginTop: 10,
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
  },
  buttonText: {
    color: "#AAC4F5",
    fontSize: 16,
    fontWeight: "700",
  },
  linkContainer: {
    marginTop: 20,
    alignItems: "center",
  },
  linkText: {
    color: "#e0e0e0",
    fontSize: 14,
  },
  linkBold: {
    color: "#5574adff",
    fontWeight: "700",
  },
});
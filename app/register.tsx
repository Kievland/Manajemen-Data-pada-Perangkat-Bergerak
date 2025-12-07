import { router } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { addDoc, collection } from "firebase/firestore";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { auth, db } from "../firebaseConfig";
import { storageHelper } from "../storage";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  // Data Mahasiswa
  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [jurusan, setJurusan] = useState("");
  const [angkatan, setAngkatan] = useState("");
  
  const [loading, setLoading] = useState(false);

  // Fungsi register-nya SAMA PERSIS, tidak diubah
  const register = async () => {
    try {
      // Validasi
      if (!email || !password || !nama || !nim || !jurusan || !angkatan) {
        alert("Semua field harus diisi!");
        return;
      }

      if (password !== confirmPassword) {
        alert("Password dan konfirmasi password tidak sama!");
        return;
      }

      if (password.length < 6) {
        alert("Password minimal 6 karakter!");
        return;
      }

      console.log("Starting registration...");
      const totalStart = Date.now();
      setLoading(true);

      // 1. Buat akun Firebase Auth
      console.log("Creating Firebase Auth account...");
      const authStart = Date.now();
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const userId = userCredential.user.uid;
      const authTime = Date.now() - authStart;
      console.log(`User created with ID: ${userId} (took ${authTime}ms)`);

      // 2. Simpan data mahasiswa ke Firestore
      console.log("Saving data to Firestore...");
      const firestoreStart = Date.now();
      const mahasiswaData = {
        userId: userId,
        email: email,
        Nama: nama,
        NIM: nim,
        Jurusan: jurusan,
        Angkatan: angkatan,
        createdAt: new Date().toISOString(),
      };
      console.log("Data to save:", JSON.stringify(mahasiswaData, null, 2));
      
      const docRef = await addDoc(collection(db, "mahasiswa"), mahasiswaData);
      const firestoreTime = Date.now() - firestoreStart;
      console.log(`Mahasiswa data saved with Doc ID: ${docRef.id} (took ${firestoreTime}ms)`);
      console.log(`Saved with userId: ${userId}`);
      console.log(`You can verify in Firestore Console: mahasiswa/${docRef.id}`);

      // 3. Simpan UID ke storage
      console.log("Saving to MMKV storage...");
      const mmkvStart = Date.now();
      storageHelper.setString("uid", userId);
      const mmkvTime = Date.now() - mmkvStart;
      console.log(`MMKV saved (took ${mmkvTime}ms)`);

      const totalTime = Date.now() - totalStart;
      console.log(`Total registration time: ${totalTime}ms`);
      console.log(`Breakdown: Auth=${authTime}ms, Firestore=${firestoreTime}ms, MMKV=${mmkvTime}ms`);

      alert("Registrasi berhasil!");
      router.replace("/home");
      
    } catch (err: any) {
      console.error("Registration error:", err);
      
      let errorMessage = "Registrasi gagal!";
      if (err.code === "auth/email-already-in-use") {
        errorMessage = "Email sudah terdaftar!";
      } else if (err.code === "auth/invalid-email") {
        errorMessage = "Format email tidak valid!";
      }
      
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    // Tambahkan KeyboardAvoidingView sebagai pembungkus utama
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.kavContainer}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Registrasi Akun Mahasiswa</Text>

        {/* Account Information */}
        <Text style={styles.sectionTitle}>Informasi Akun</Text>
        
        <Text style={styles.label}>Email:</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          placeholderTextColor="#999"
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
        />

        <Text style={styles.label}>Password:</Text>
        <TextInput
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          placeholder="Minimal 6 karakter"
          placeholderTextColor="#999"
          style={styles.input}
        />

        <Text style={styles.label}>Konfirmasi Password:</Text>
        <TextInput
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder="Ulangi password"
          placeholderTextColor="#999"
          style={styles.input}
        />

        {/* Student Information */}
        <Text style={styles.sectionTitle}>Data Mahasiswa</Text>

        <Text style={styles.label}>Nama Lengkap:</Text>
        <TextInput
          value={nama}
          onChangeText={setNama}
          placeholder="Nama lengkap mahasiswa"
          placeholderTextColor="#999"
          style={styles.input}
        />

        <Text style={styles.label}>NIM:</Text>
        <TextInput
          value={nim}
          onChangeText={setNim}
          placeholder="Nomor Induk Mahasiswa"
          placeholderTextColor="#999"
          keyboardType="numeric"
          style={styles.input}
        />

        <Text style={styles.label}>Jurusan:</Text>
        <TextInput
          value={jurusan}
          onChangeText={setJurusan}
          placeholder="Jurusan"
          placeholderTextColor="#999"
          style={styles.input}
        />

        <Text style={styles.label}>Angkatan:</Text>
        <TextInput
          value={angkatan}
          onChangeText={setAngkatan}
          placeholder="Angkatan"
          placeholderTextColor="#999"
          keyboardType="numeric"
          style={styles.input}
        />

        {/* Register Button */}
        <TouchableOpacity 
          style={[styles.button, loading && styles.buttonDisabled]} 
          onPress={register}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Daftar</Text>
          )}
        </TouchableOpacity>

        {/* Login Link */}
        <TouchableOpacity 
          style={styles.linkContainer}
          onPress={() => router.push("/login")}
        >
          <Text style={styles.linkText}>
            Sudah punya akun? <Text style={styles.linkBold}>Login di sini</Text>
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// STYLES YANG DIPOLES
const styles = StyleSheet.create({
  kavContainer: {
    flex: 1,
    backgroundColor: "#FFF2C6", 
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 40, 
    paddingBottom: 40, 
  },
  title: {
    fontSize: 35,
    fontWeight: "bold",
    marginBottom: 24,
    marginTop: 20,
    textAlign: "center",
    color: '#445ba2ff',
    fontFamily: "monospace",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 16,
    marginBottom: 12,
    color: "#333",
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    color: "#555",
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: '#FFF8DE',
    borderRadius: 8,
    padding: 14,
    marginBottom: 16,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#8CA9FF",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  linkContainer: {
    marginTop: 20,
    alignItems: "center",
  },
  linkText: {
    color: "#666",
    fontSize: 14,
  },
  linkBold: {
    color: "#2f4a9cff",
    fontWeight: "600",
  },
}); 
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [result, setResult] = useState("");

  const checkAge = () => {
    const ageNum = parseInt(age);
    if (isNaN(ageNum)) {
      setResult("⚠️ Vui lòng nhập số tuổi hợp lệ!");
      return;
    }

    let category = "";
    if (ageNum <= 2) category = "Em bé";
    else if (ageNum <= 6) category = "Trẻ em";
    else if (ageNum <= 65) category = "Người lớn";
    else category = "Người già";

    setResult(`${name} thuộc nhóm: ${category}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>THỰC HÀNH 01</Text>

      {/* Khung xám bao quanh phần nhập liệu */}
      <View style={styles.formBox}>
        <TextInput
          style={styles.input}
          placeholder="Họ và tên"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Tuổi"
          keyboardType="numeric"
          value={age}
          onChangeText={setAge}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={checkAge}>
        <Text style={styles.buttonText}>Kiểm tra</Text>
      </TouchableOpacity>

      {result !== "" && <Text style={styles.result}>{result}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  formBox: {
    width: "85%",
    backgroundColor: "#f0f0f0", // nền xám nhạt
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  result: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "500",
  },
});

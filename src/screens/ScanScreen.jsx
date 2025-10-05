import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  Alert,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import colors from "../theme/colors";
import API from "../Api";
import theme from "../theme/theme";

const ScanScreen = () => {
  const [labelId, setLabelId] = useState("");
  const [scannedData, setScannedData] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleScanOK = async () => {
    if (!labelId.trim()) {
      Alert.alert("Warning", "Please enter a Label ID");
      return;
    }

    const alreadyExists = scannedData.some(
      (item) => item.labelId === labelId.trim()
    );
    if (alreadyExists) {
      Alert.alert("ℹ️ Info", "This Label ID has already been scanned.");
      setLabelId("");
      return;
    }

    try {
      setLoading(true);
      const response = await API.post("/scan", { labelId: labelId.trim() });
      const { item } = response.data;

      if (item) {
        const newScan = {
          labelId: item.label_id,
          status: item.status,
          timestamp: item.timestamp,
        };
        setScannedData((prev) => [newScan, ...prev]);
        setLabelId("");
        Alert.alert("✅ Success", "Scan updated successfully");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("❌ Error", "Label ID not found");
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.tableRow}>
      <Text style={[styles.cell, { fontWeight: "bold" }]}>
        {item.labelId}
      </Text>
      <Text style={styles.cell}>{item.status}</Text>
      <Text style={[styles.cell, { color: colors.textLight }]}>
        {new Date(item.timestamp).toLocaleString()}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Barcode Scanner</Text>

      <View style={styles.inputCard}>
        <TextInput
          placeholder="Enter or scan Label ID"
          value={labelId}
          onChangeText={setLabelId}
          style={styles.input}
          placeholderTextColor={colors.textLight}
          editable={!loading}
        />

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleScanOK}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Scan OK</Text>
          )}
        </TouchableOpacity>
      </View>

      <Image
        source={require("../assets/images/check.png")}
        style={styles.checkIcon}
      />

      <View style={styles.resultsCard}>
        <Text style={styles.subHeader}>Scanned Results</Text>
        <View style={styles.tableHeader}>
          <Text style={[styles.cell, styles.headerCell]}>Label ID</Text>
          <Text style={[styles.cell, styles.headerCell]}>Status</Text>
          <Text style={[styles.cell, styles.headerCell]}>Timestamp</Text>
        </View>

        <FlatList
          data={scannedData}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.tableContent}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f7fa", // a very light gray
  },
  header: {
    fontSize: 28,
    fontFamily: theme.fonts.poppinsSemiBold,
    color: colors.textDark,
    textAlign: "center",
    marginBottom: 20,
  },
  inputCard: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 10,
    padding: 10,
    fontFamily: theme.fonts.poppinsRegular,
    marginBottom: 15,
    color: colors.textDark,
    backgroundColor: "#fafafa",
  },
  button: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#fff",
    fontFamily: theme.fonts.poppinsSemiBold,
    fontSize: 12,
  },
  checkIcon: {
    width: 100,
    height: 100,
    alignSelf: "center",
    marginVertical: 30,
    tintColor: colors.primary, // Add a tint for a modern, flat look
    resizeMode: "contain",
  },
  resultsCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  subHeader: {
    fontSize: 14,
    fontFamily: theme.fonts.poppinsSemiBold,
    color: colors.textDark,
    marginBottom: 15,
  },
  tableHeader: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#e0e0e0",
    paddingBottom: 5,
  },
  tableContent: {
    paddingBottom: 10, // Add some padding to the bottom of the list
    fontFamily: theme.fonts.poppinsMedium,
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#f0f0f0", // Lighter border
  },
  cell: {
    flex: 1,
    textAlign: "center",
    color: colors.textDark,
    fontSize: 12,
    fontFamily: theme.fonts.poppinsMedium,
  },
  headerCell: {
    fontFamily: theme.fonts.poppinsSemiBold,
    color: colors.textDark,
    fontSize: 12,
  },
});

export default ScanScreen;
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

const ScanResultCard = ({ data }: { data: { labelId: string; timestamp: string; status: string } }) => {
  return (
    <View style={styles.card}>
      <Text>Label ID: {data.labelId}</Text>
      <Text>Timestamp: {data.timestamp}</Text>
      <Text>Status: {data.status}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.lightGray,
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
  },
});

export default ScanResultCard;

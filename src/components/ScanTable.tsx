import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import colors from '../theme/colors';

const ScanTable = ({ data }: { data: { id: number; loginId: string; status: string }[] }) => {
  return (
    <View>
      <View style={styles.headerRow}>
        <Text style={styles.header}>S.No</Text>
        <Text style={styles.header}>Login ID</Text>
        <Text style={styles.header}>Status</Text>
      </View>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.cell}>{item.id}</Text>
            <Text style={styles.cell}>{item.loginId}</Text>
            <Text style={styles.cell}>{item.status}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  header: {
    flex: 1,
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 8,
  },
  cell: {
    flex: 1,
  },
});

export default ScanTable;

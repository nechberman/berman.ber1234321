import React, { useContext } from 'react';
import { View, ScrollView, Linking, StyleSheet } from 'react-native';
import { List, Text, Card, Chip, IconButton, useTheme } from 'react-native-paper';
import { CampContext } from '../context/CampContext';

export default function ScheduleScreen() {
  const { schedule } = useContext(CampContext);
  const theme = useTheme();

  const openWaze = (location) => {
    if (!location) return;
    Linking.openURL(`https://waze.com/ul?q=${encodeURIComponent(location)}`);
  };

  return (
    <ScrollView style={styles.container}>
      {schedule.map((day, index) => (
        <View key={day.id} style={styles.daySection}>
          <Text style={styles.dayTitle}>{day.day}</Text>
          {day.activities.map((item) => (
            <Card key={item.id} style={styles.card}>
              <Card.Content>
                <View style={styles.row}>
                  <Text style={styles.time}>{item.time}</Text>
                  <Text style={styles.title}>{item.title}</Text>
                </View>
                {item.responsible ? <Text style={styles.detail}>אחראי: {item.responsible}</Text> : null}
                {item.location ? (
                    <View style={styles.locationContainer}>
                        <Text style={styles.detail}>מיקום: {item.location}</Text>
                        <IconButton 
                            icon="navigation" 
                            size={20} 
                            mode="contained"
                            containerColor={theme.colors.primary}
                            iconColor="#fff"
                            onPress={() => openWaze(item.location)} 
                        />
                    </View>
                ) : null}
              </Card.Content>
            </Card>
          ))}
        </View>
      ))}
      <View style={{height: 20}} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 10 },
  daySection: { marginBottom: 20 },
  dayTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, textAlign: 'center', color: '#1a1a1a' },
  card: { marginBottom: 8, direction: 'rtl' },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  time: { fontWeight: 'bold', fontSize: 16, color: '#007AFF', marginLeft: 10, width: 50 },
  title: { fontSize: 16, flex: 1, fontWeight: 'bold' },
  detail: { fontSize: 14, color: '#666', marginTop: 2, flex: 1 },
  locationContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 5 }
});

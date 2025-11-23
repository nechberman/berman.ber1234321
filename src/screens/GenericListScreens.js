import React, { useContext, useState } from 'react';
import { View, FlatList, StyleSheet, Linking, TouchableOpacity } from 'react-native';
import { Text, Card, Avatar, Searchbar, Button, List, Divider, Checkbox } from 'react-native-paper';
import { CampContext } from '../context/CampContext';
import { getAllStudents } from '../data';

// --- Rooms Screen ---
export function RoomsScreen() {
  const { rooms } = useContext(CampContext);
  const [search, setSearch] = useState('');

  const filteredRooms = rooms.filter(r => 
    r.number.includes(search) || r.students.some(s => s.includes(search))
  );

  return (
    <View style={styles.container}>
      <Searchbar placeholder="חיפוש חדר או תלמיד" onChangeText={setSearch} value={search} style={styles.search} />
      <FlatList
        data={filteredRooms}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Title title={`חדר ${item.number}`} left={(props) => <Avatar.Icon {...props} icon="bed" size={40} />} />
            <Card.Content>
              {item.students.map((s, idx) => (
                <Text key={idx} style={styles.listItem}>• {s}</Text>
              ))}
            </Card.Content>
          </Card>
        )}
      />
    </View>
  );
}

// --- Staff Screen ---
export function StaffScreen() {
  const { staff } = useContext(CampContext);

  const contact = (type, val) => {
    if(type === 'phone') Linking.openURL(`tel:${val}`);
    if(type === 'mail') Linking.openURL(`mailto:${val}`);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={staff}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <List.Item
            title={item.name}
            description={`${item.phone} | ${item.email}`}
            left={props => <List.Icon {...props} icon="account" />}
            right={props => (
                <View style={{flexDirection: 'row'}}>
                    <Button onPress={() => contact('phone', item.phone)} compact icon="phone">חייג</Button>
                </View>
            )}
            style={styles.card}
          />
        )}
      />
    </View>
  );
}

// --- Places Screen ---
export function PlacesScreen() {
    const { places } = useContext(CampContext);
    return (
        <View style={styles.container}>
            <FlatList
                data={places}
                keyExtractor={item => item.id}
                renderItem={({item}) => (
                    <Card style={styles.card}>
                        <Card.Title title={item.name} subtitle={`תשלום: ${item.payment} (${item.paid ? 'שולם' : 'לא שולם'})`} />
                        <Card.Content>
                            <Text>מפעיל: {item.op1}</Text>
                            {item.notes ? <Text style={{color:'gray', marginTop:5}}>הערות: {item.notes}</Text> : null}
                            <Button onPress={() => Linking.openURL(`tel:${item.op1.replace(/[^0-9]/g, '')}`)}>חייג למפעיל</Button>
                        </Card.Content>
                    </Card>
                )}
            />
        </View>
    );
}

// --- Attendance Screen ---
export function AttendanceScreen() {
    const { events, attendance, updateAttendance } = useContext(CampContext);
    const [selectedEvent, setSelectedEvent] = useState(events[0]);
    const students = getAllStudents();
    
    // Stats
    const currentEventData = attendance[selectedEvent] || {};
    const presentCount = Object.values(currentEventData).filter(s => s === 'present').length;
    const missingCount = Object.values(currentEventData).filter(s => s === 'absent').length;

    return (
        <View style={styles.container}>
            <View style={{marginBottom: 10}}>
                <Text style={{fontSize: 16, marginBottom: 5}}>בחר אירוע:</Text>
                <FlatList 
                    horizontal 
                    data={events}
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={item => item}
                    renderItem={({item}) => (
                        <Chip 
                            selected={selectedEvent === item} 
                            onPress={() => setSelectedEvent(item)}
                            style={{marginRight: 5}}
                        >
                            {item}
                        </Chip>
                    )}
                />
            </View>
            
            <View style={styles.stats}>
                <Text style={{color:'green'}}>נוכחים: {presentCount}</Text>
                <Text style={{color:'red'}}>חסרים: {missingCount}</Text>
                <Text>סה"כ: {students.length}</Text>
            </View>

            <FlatList
                data={students}
                keyExtractor={(item) => item.name}
                renderItem={({item}) => {
                    const status = currentEventData[item.name];
                    return (
                        <View style={styles.row}>
                            <View style={{flex: 1}}>
                                <Text style={styles.bold}>{item.name}</Text>
                                <Text style={styles.small}>חדר {item.room}</Text>
                            </View>
                            <View style={{flexDirection: 'row'}}>
                                <Button 
                                    mode={status === 'present' ? 'contained' : 'outlined'} 
                                    onPress={() => updateAttendance(selectedEvent, item.name, 'present')}
                                    compact
                                    buttonColor={status === 'present' ? '#4caf50' : undefined}
                                >
                                    נוכח
                                </Button>
                                <Button 
                                    mode={status === 'absent' ? 'contained' : 'outlined'} 
                                    onPress={() => updateAttendance(selectedEvent, item.name, 'absent')}
                                    compact
                                    style={{marginLeft: 5}}
                                    buttonColor={status === 'absent' ? '#f44336' : undefined}
                                >
                                    חסר
                                </Button>
                            </View>
                        </View>
                    );
                }}
                ItemSeparatorComponent={() => <Divider />}
            />
        </View>
    );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 10 },
  card: { marginBottom: 10, backgroundColor: 'white', borderRadius: 8 },
  listItem: { fontSize: 16, paddingVertical: 2 },
  search: { marginBottom: 10, backgroundColor: 'white' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 5, justifyContent: 'space-between' },
  bold: { fontWeight: 'bold', fontSize: 16, textAlign: 'left' },
  small: { fontSize: 12, color: 'gray', textAlign: 'left' },
  stats: { flexDirection: 'row', justifyContent: 'space-around', padding: 10, backgroundColor: '#e0e0e0', borderRadius: 8, marginBottom: 10 }
});

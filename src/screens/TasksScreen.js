import React, { useState, useContext } from 'react';
import { View, FlatList, StyleSheet, Alert } from 'react-native';
import { TextInput, Button, Card, Text, SegmentedButtons, FAB, Dialog, Portal, Chip, Badge } from 'react-native-paper';
import { CampContext } from '../context/CampContext';

export default function TasksScreen() {
  const { tasks, addTask, updateTaskStatus, faults, addFault, updateFaultStatus } = useContext(CampContext);
  const [tab, setTab] = useState('tasks'); // 'tasks' or 'faults'
  const [visible, setVisible] = useState(false);
  
  // Form State
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [responsible, setResponsible] = useState('');
  const [urgent, setUrgent] = useState(false);

  const handleSubmit = () => {
    if (tab === 'tasks') {
        addTask({ title, desc, responsible, urgency: urgent ? 'דחוף' : 'רגיל' });
    } else {
        addFault({ description: title, location: desc, responsible });
    }
    setTitle(''); setDesc(''); setResponsible(''); setUrgent(false);
    setVisible(false);
  };

  const renderTaskItem = ({ item }) => (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.headerRow}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            {item.urgency === 'דחוף' && <Chip icon="alert" style={{backgroundColor: '#ffebee'}}>דחוף</Chip>}
        </View>
        <Text style={styles.desc}>{item.desc}</Text>
        <Text style={styles.sub}>אחראי: {item.responsible}</Text>
        <View style={styles.actions}>
            <Chip 
                selected={item.status === 'בוצע'} 
                onPress={() => updateTaskStatus(item.id, item.status === 'בוצע' ? 'פתוח' : 'בוצע')}
                icon={item.status === 'בוצע' ? 'check' : 'clock-outline'}
            >
                {item.status}
            </Chip>
        </View>
      </Card.Content>
    </Card>
  );

  const renderFaultItem = ({ item }) => (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.headerRow}>
            <Text style={styles.cardTitle}>תקלה: {item.description}</Text>
        </View>
        <Text style={styles.desc}>מיקום: {item.location}</Text>
        <Text style={styles.sub}>אחראי: {item.responsible}</Text>
        <View style={styles.actions}>
            <Chip 
                mode="outlined"
                selected={item.status === 'בוצע'} 
                onPress={() => updateFaultStatus(item.id, 'בוצע')}
                style={{borderColor: item.status === 'בוצע' ? 'green' : 'orange'}}
            >
                {item.status === 'בוצע' ? 'טופל (יימחק)' : 'סימון כטופל'}
            </Chip>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <SegmentedButtons
        value={tab}
        onValueChange={setTab}
        buttons={[
          { value: 'tasks', label: 'משימות' },
          { value: 'faults', label: 'תקלות' },
        ]}
        style={styles.seg}
      />

      <FlatList
        data={tab === 'tasks' ? tasks : faults}
        keyExtractor={item => item.id}
        renderItem={tab === 'tasks' ? renderTaskItem : renderFaultItem}
        contentContainerStyle={{paddingBottom: 80}}
        ListEmptyComponent={<Text style={{textAlign:'center', marginTop: 20}}>אין רשומות</Text>}
      />

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => setVisible(true)}
        label={tab === 'tasks' ? 'משימה חדשה' : 'דיווח תקלה'}
      />

      <Portal>
        <Dialog visible={visible} onDismiss={() => setVisible(false)} style={{direction: 'rtl'}}>
          <Dialog.Title>{tab === 'tasks' ? 'משימה חדשה' : 'דיווח תקלה'}</Dialog.Title>
          <Dialog.Content>
            <TextInput label={tab === 'tasks' ? 'כותרת' : 'תיאור התקלה'} value={title} onChangeText={setTitle} style={styles.input} />
            <TextInput label={tab === 'tasks' ? 'תיאור' : 'מיקום'} value={desc} onChangeText={setDesc} style={styles.input} />
            <TextInput label="אחראי" value={responsible} onChangeText={setResponsible} style={styles.input} />
            {tab === 'tasks' && (
                <Button mode={urgent ? 'contained' : 'outlined'} onPress={() => setUrgent(!urgent)} style={{marginTop: 10}} buttonColor={urgent ? 'red' : undefined}>
                    {urgent ? 'דחיפות: דחוף' : 'דחיפות: רגיל'}
                </Button>
            )}
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setVisible(false)}>ביטול</Button>
            <Button onPress={handleSubmit}>שמור</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 10 },
  seg: { marginBottom: 10 },
  card: { marginBottom: 10 },
  cardTitle: { fontWeight: 'bold', fontSize: 16 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  desc: { marginTop: 5, fontSize: 14 },
  sub: { fontSize: 12, color: '#666', marginTop: 5 },
  actions: { flexDirection: 'row', marginTop: 10, justifyContent: 'flex-end' },
  fab: { position: 'absolute', margin: 16, right: 0, bottom: 0 },
  input: { marginBottom: 10, backgroundColor: 'white' }
});

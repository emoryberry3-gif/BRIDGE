import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

const features = [
  'QR Event Check-in',
  'RSVP + Waitlist',
  'Sunday Streak Tracking',
  'Member Messaging',
  'Sermon Notes',
  'Announcements Feed'
];

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Welcome to BRIDGE</Text>
        <Text style={styles.subtitle}>Your church community, connected.</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>This Week</Text>
          <Text style={styles.body}>Sunday Service • 10:00 AM</Text>
          <Text style={styles.body}>Your current streak: 4 Sundays</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Core Features</Text>
          {features.map((item) => (
            <Text style={styles.listItem} key={item}>• {item}</Text>
          ))}
        </View>
      </ScrollView>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F8FA' },
  container: { padding: 20, gap: 16 },
  title: { fontSize: 30, fontWeight: '700', color: '#111827' },
  subtitle: { fontSize: 16, color: '#4B5563' },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2
  },
  cardTitle: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  body: { fontSize: 15, color: '#374151', marginBottom: 4 },
  listItem: { fontSize: 15, color: '#1F2937', marginBottom: 2 }
});

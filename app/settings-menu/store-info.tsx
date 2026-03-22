import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, Stack } from 'expo-router';
import { useAppContext } from '@/context/app-context';

export default function StoreInfoScreen() {
  const router = useRouter();
  const { theme } = useAppContext();
  const isDark = theme === 'dark';

  const bgColor = isDark ? '#151718' : '#FAF9F6';
  const cardColor = isDark ? '#1E2123' : '#FFF';
  const textColor = isDark ? '#ECEDEE' : '#333';
  const borderColor = isDark ? '#333' : '#F0F0F0';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={[styles.header, { backgroundColor: cardColor, borderBottomColor: borderColor }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={textColor} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textColor }]}>ຂໍ້ມູນຮ້ານຄ້າ (Store Info)</Text>
        <TouchableOpacity>
          <Text style={styles.saveBtn}>ບັນທຶກ</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.card, { backgroundColor: cardColor }]}>
          <Text style={styles.label}>ຊື່ຮ້ານຄ້າ</Text>
          <TextInput 
            style={[styles.input, { color: textColor, borderColor: borderColor }]} 
            placeholder="ໃສ່ຊື່ຮ້ານຄ້າ..." 
            defaultValue="ຮ້ານທ່ານສົມສັກ" 
          />

          <Text style={styles.label}>ເບີໂທລະສັບ</Text>
          <TextInput 
            style={[styles.input, { color: textColor, borderColor: borderColor }]} 
            placeholder="ໃສ່ເບີໂທ..." 
            defaultValue="020 1234 5678" 
          />

          <Text style={styles.label}>ທີ່ຢູ່</Text>
          <TextInput 
            style={[styles.input, { color: textColor, borderColor: borderColor, height: 100 }]} 
            placeholder="ໃສ່ທີ່ຢູ່..." 
            multiline
            defaultValue="ນະຄອນຫຼວງວຽງຈັນ, ສປປ ລາວ" 
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
  },
  headerTitle: { fontSize: 18, fontWeight: '800' },
  saveBtn: { color: '#134E48', fontWeight: '700', fontSize: 15 },
  content: { padding: 16 },
  card: { padding: 20, borderRadius: 20 },
  label: { fontSize: 14, fontWeight: '700', color: '#888', marginBottom: 8, marginTop: 10 },
  input: { borderWidth: 1, borderRadius: 12, padding: 14, fontSize: 16 },
});

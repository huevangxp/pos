import { useAppContext } from "@/context/app-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, Stack } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const POPULAR_PRINTERS = [
  { id: 'tp909', name: 'POS Printer TP909-UL', type: 'USB/LAN' },
  { id: 'xp80', name: 'Xprinter XP-Q800', type: 'Bluetooth' },
  { id: 'epson', name: 'Epson TM-T88VI', type: 'LAN' },
  { id: 'sunmi', name: 'Sunmi V2 Pro (Built-in)', type: 'Internal' },
];

export default function PrinterSettingsScreen() {
  const router = useRouter();
  const { theme } = useAppContext();
  const [selectedPrinter, setSelectedPrinter] = useState<string | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'connecting' | 'connected' | 'failed'>('idle');
  const [autoPrint, setAutoPrint] = useState(false);
  
  const isDark = theme === "dark";
  const bgColor = isDark ? "#151718" : "#FAF9F6";
  const cardColor = isDark ? "#1E2123" : "#FFF";
  const textColor = isDark ? "#ECEDEE" : "#333";
  const borderColor = isDark ? "#333" : "#F0F0F0";

  const handleConnect = (id: string) => {
    setSelectedPrinter(id);
    setConnectionStatus('connecting');
    
    // Simulate connection logic
    setTimeout(() => {
      if (id === 'tp909') {
        setConnectionStatus('connected');
      } else {
        // Mock a failure for some others to show the UI
        setConnectionStatus('failed');
      }
    }, 2000);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={[styles.header, { backgroundColor: cardColor, borderBottomColor: borderColor }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={textColor} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textColor }]}>
          ຕັ້ງຄ່າເຄື່ອງພິມ (Printer)
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        
        {/* Connection Status Card */}
        <View style={[styles.card, { backgroundColor: cardColor, marginBottom: 20 }]}>
          <Text style={styles.sectionTitle}>ສະຖານະການເຊື່ອມຕໍ່</Text>
          <View style={styles.statusRow}>
             <View style={[styles.statusIndicator, 
                { backgroundColor: connectionStatus === 'connected' ? '#52C41A' : connectionStatus === 'failed' ? '#FF4D4F' : '#FAAD14' }
             ]} />
             <Text style={[styles.statusLabel, { color: textColor }]}>
                {connectionStatus === 'connected' ? 'ເຊື່ອມຕໍ່ແລ້ວ' : 
                 connectionStatus === 'connecting' ? 'ກຳລັງເຊື່ອມຕໍ່...' :
                 connectionStatus === 'failed' ? 'ການເຊື່ອມຕໍ່ຫຼົ້ມເຫຼວ' : 'ລໍຖ້າການເຊື່ອມຕໍ່'}
             </Text>
          </View>
          {selectedPrinter && (
            <Text style={styles.printerInfo}>
              ອຸປະກອນ: {POPULAR_PRINTERS.find(p => p.id === selectedPrinter)?.name}
            </Text>
          )}
        </View>

        {/* Available Printers List */}
        <Text style={styles.sectionLabel}>ເລືອກເຄື່ອງພິມ (Available Printers)</Text>
        <View style={[styles.listContainer, { backgroundColor: cardColor }]}>
          {POPULAR_PRINTERS.map((printer, index) => (
            <TouchableOpacity 
              key={printer.id}
              style={[
                styles.printerItem, 
                { borderTopWidth: index === 0 ? 0 : 1, borderTopColor: borderColor }
              ]}
              onPress={() => handleConnect(printer.id)}
            >
              <View style={styles.printerIconBox}>
                <Ionicons name="print" size={24} color="#134E48" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.printerName, { color: textColor }]}>{printer.name}</Text>
                <Text style={styles.printerType}>{printer.type}</Text>
              </View>
              {selectedPrinter === printer.id && connectionStatus === 'connecting' ? (
                <ActivityIndicator size="small" color="#134E48" />
              ) : selectedPrinter === printer.id && connectionStatus === 'connected' ? (
                <Ionicons name="checkmark-circle" size={24} color="#52C41A" />
              ) : selectedPrinter === printer.id && connectionStatus === 'failed' ? (
                <Ionicons name="alert-circle" size={24} color="#FF4D4F" />
              ) : (
                <Ionicons name="chevron-forward" size={20} color="#CCC" />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Global Printer Settings */}
        <Text style={styles.sectionLabel}>ການຕັ້ງຄ່າການພິມ</Text>
        <View style={[styles.listContainer, { backgroundColor: cardColor }]}>
          <View style={styles.settingRow}>
            <View>
              <Text style={[styles.mainLabel, { color: textColor }]}>ພິມອັດຕະໂນມັດ</Text>
              <Text style={styles.subText}>ພິມໃບບິນທັນທີເມື່ອຊໍາລະເງິນ</Text>
            </View>
            <Switch value={autoPrint} onValueChange={setAutoPrint} />
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.testBtn, { opacity: connectionStatus === 'connected' ? 1 : 0.6 }]}
          disabled={connectionStatus !== 'connected'}
        >
          <Ionicons name="receipt-outline" size={20} color="#FFF" />
          <Text style={styles.testBtnText}>ທົດສອບພິມໃບບິນ</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    gap: 15,
  },
  headerTitle: { fontSize: 18, fontWeight: "800" },
  content: { padding: 16 },
  card: { padding: 20, borderRadius: 24, elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#888', textTransform: 'uppercase', marginBottom: 12 },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  statusIndicator: { width: 10, height: 10, borderRadius: 5 },
  statusLabel: { fontSize: 18, fontWeight: '800' },
  printerInfo: { fontSize: 14, color: '#888', marginTop: 8 },
  sectionLabel: { fontSize: 13, fontWeight: '700', color: '#999', marginLeft: 16, marginTop: 20, marginBottom: 10, textTransform: "uppercase" },
  listContainer: { borderRadius: 24, overflow: 'hidden' },
  printerItem: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 16 },
  printerIconBox: { width: 44, height: 44, borderRadius: 12, backgroundColor: 'rgba(19, 78, 72, 0.1)', justifyContent: 'center', alignItems: 'center' },
  printerName: { fontSize: 16, fontWeight: '700' },
  printerType: { fontSize: 13, color: '#888', marginTop: 2 },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  mainLabel: { fontSize: 16, fontWeight: "700" },
  subText: { fontSize: 13, color: "#888", marginTop: 4 },
  testBtn: { backgroundColor: "#134E48", padding: 18, borderRadius: 16, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 10, marginTop: 30 },
  testBtnText: { color: "#FFF", fontWeight: "800", fontSize: 16 },
});

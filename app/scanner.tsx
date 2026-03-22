import { View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView, Animated, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, Stack } from 'expo-router';
import { useAppContext } from '@/context/app-context';
import { useState, useRef, useEffect } from 'react';
import { CameraView, useCameraPermissions } from 'expo-camera';

const { width, height } = Dimensions.get('window');

export default function ScannerScreen() {
  const router = useRouter();
  const { theme, cart, addToCart, products, clearCart } = useAppContext();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [hasFlash, setHasFlash] = useState(false);
  
  const isDark = theme === 'dark';
  const scanAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanAnim, { toValue: 1, duration: 2000, useNativeDriver: true }),
        Animated.timing(scanAnim, { toValue: 0, duration: 2000, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  if (!permission) {
    return <View style={styles.container}><ActivityIndicator size="large" color="#134E48" /></View>;
  }

  if (!permission.granted) {
    return (
      <View style={[styles.modalOverlay, { backgroundColor: 'rgba(0,0,0,0.7)' }]}>
        <View style={[styles.popupCard, { backgroundColor: isDark ? '#1E2123' : '#FFF' }]}>
          <View style={styles.glowIconBox}>
             <Ionicons name="camera" size={50} color="#134E48" />
          </View>
          <Text style={[styles.popupTitle, { color: isDark ? '#FFF' : '#333' }]}>ຕ້ອງການນໍາໃຊ້ກ້ອງຖ່າຍຮູບ</Text>
          <Text style={styles.popupSub}>ພວກເຮົາຕ້ອງການນຳໃຊ້ກ້ອງເພື່ອສະແກນບາໂຄ້ດຜະລິດຕະພັນ ແລະ ເພີ່ມລາຍການເຂົ້າໃນບິນຂອງທ່ານ.</Text>
          
          <TouchableOpacity style={styles.allowBtn} onPress={requestPermission}>
            <Text style={styles.allowBtnText}>ອະນຸຍາດ (Allow Access)</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelLink} onPress={() => router.back()}>
             <Text style={styles.cancelLinkText}>ກັບຄືນ (Go Back)</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    if (scanned) return;
    setScanned(true);

    const product = products.find(p => p.barcode === data);
    if (product) {
       addToCart(product);
       // Alert if needed or haptic feedback
    }
    
    // Resume scanning after 1.5 seconds
    setTimeout(() => setScanned(false), 1500);
  };

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#000' : '#FAF9F6' }]}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* Top Section - Live Camera Feed (60% Height) */}
      <View style={styles.cameraSection}>
        <CameraView
          style={StyleSheet.absoluteFillObject}
          facing="back"
          enableTorch={hasFlash}
          onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
          barcodeScannerSettings={{
            barcodeTypes: ["qr", "ean13", "ean8", "code128", "code39"],
          }}
        >
          {/* Header Overlay */}
          <View style={styles.topOverlay}>
            <TouchableOpacity style={styles.iconBtn} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={24} color="#FFF" />
            </TouchableOpacity>
            <Text style={styles.scannerTitle}>Scan Product Barcode</Text>
            <TouchableOpacity style={styles.iconBtn} onPress={() => setHasFlash(!hasFlash)}>
              <Ionicons name={hasFlash ? "flash" : "flash-off"} size={24} color={hasFlash ? "#FFD700" : "#FFF"} />
            </TouchableOpacity>
          </View>

          {/* Scanner Guide Frame */}
          <View style={styles.scannerContainer}>
             <View style={styles.scannerFrame}>
                <View style={[styles.corner, styles.topLeft]} />
                <View style={[styles.corner, styles.topRight]} />
                <View style={[styles.corner, styles.bottomLeft]} />
                <View style={[styles.corner, styles.bottomRight]} />
                
                <Animated.View style={[styles.laserLine, {
                  transform: [{ translateY: scanAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, width * 0.7 - 4]
                  })}]
                }]} />
             </View>
             {scanned && (
               <View style={styles.scannedLabel}>
                 <ActivityIndicator size="small" color="#FFF" />
                 <Text style={styles.scannedText}>Scanned Successfully!</Text>
               </View>
             )}
          </View>
        </CameraView>
      </View>

      {/* Bottom Section - Invoice/Cart Details (40% Height) */}
      <View style={[styles.invoiceSection, { backgroundColor: isDark ? '#1E2123' : '#FFF' }]}>
        <View style={styles.invoiceHeader}>
          <Text style={[styles.invoiceTitle, { color: isDark ? '#FFF' : '#333' }]}>ລາຍການສິນຄ້າ (Invoice List)</Text>
          <TouchableOpacity onPress={clearCart}>
             <Text style={styles.clearText}>ລຶບທັງໝົດ</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.itemsList}>
          {cart.map((item, idx) => (
             <View key={`${item.id}-${idx}`} style={[styles.itemRow, { borderBottomColor: isDark ? '#333' : '#F0F0F0' }]}>
                <View style={styles.itemInfo}>
                   <Text style={[styles.itemName, { color: isDark ? '#ECEDEE' : '#333' }]}>{item.name}</Text>
                   <Text style={styles.itemCategory}>{item.category} • {item.price.toLocaleString()} ₭</Text>
                </View>
                <View style={styles.qtyBox}>
                   <Text style={[styles.qtyText, { color: isDark ? '#FFF' : '#333' }]}>x{item.quantity}</Text>
                   <Text style={styles.subPrice}>{(item.price * item.quantity).toLocaleString()} ₭</Text>
                </View>
             </View>
          ))}
          {cart.length === 0 && (
            <View style={styles.emptyState}>
              <Ionicons name="cart-outline" size={40} color="#CCC" />
              <Text style={styles.emptyText}>ຍັງບໍ່ມີລາຍການສະແກນ...</Text>
            </View>
          )}
        </ScrollView>

        <View style={[styles.invoiceFooter, { borderTopColor: isDark ? '#333' : '#F0F0F0' }]}>
           <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>ຍອດລວມ (Total):</Text>
              <Text style={styles.totalValue}>{totalPrice.toLocaleString()} ₭</Text>
           </View>
           <TouchableOpacity 
             style={[styles.addInvoiceBtn, { opacity: cart.length > 0 ? 1 : 0.6 }]}
             disabled={cart.length === 0}
             onPress={() => {
               // Logic to push cart into a final invoice or save check
               alert("Bill Saved Successfully!");
               clearCart();
               router.back();
             }}
           >
              <Ionicons name="newspaper-outline" size={20} color="#FFF" />
              <Text style={styles.addInvoiceText}>ສ້າງໃບ Invoice</Text>
           </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
  modalOverlay: { 
    ...StyleSheet.absoluteFillObject, 
    justifyContent: 'center', 
    alignItems: 'center', 
    zIndex: 999 
  },
  popupCard: { 
    width: width * 0.85, 
    padding: 30, 
    borderRadius: 32, 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 20
  },
  glowIconBox: { 
    width: 100, 
    height: 100, 
    borderRadius: 50, 
    backgroundColor: 'rgba(19, 78, 72, 0.1)', 
    justifyContent: 'center', 
    alignItems: 'center',
    marginBottom: 20
  },
  popupTitle: { 
    fontSize: 22, 
    fontWeight: '800', 
    textAlign: 'center', 
    marginBottom: 12 
  },
  popupSub: { 
    fontSize: 14, 
    color: '#888', 
    textAlign: 'center', 
    lineHeight: 22,
    marginBottom: 30
  },
  allowBtn: { 
    backgroundColor: '#134E48', 
    width: '100%', 
    padding: 18, 
    borderRadius: 20, 
    alignItems: 'center' 
  },
  allowBtnText: { 
    color: '#FFF', 
    fontWeight: '800', 
    fontSize: 16 
  },
  cancelLink: { 
    marginTop: 20 
  },
  cancelLinkText: { 
    color: '#999', 
    fontWeight: '700' 
  },
  cameraSection: { flex: 6, position: 'relative' },
  topOverlay: { position: 'absolute', top: 20, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, zIndex: 10 },
  iconBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  scannerTitle: { color: '#FFF', fontSize: 16, fontWeight: '800', textShadowColor: '#000', textShadowRadius: 10 },
  scannerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.4)' },
  scannerFrame: { width: width * 0.7, height: width * 0.7, position: 'relative' },
  corner: { position: 'absolute', width: 30, height: 30, borderColor: '#134E48', borderWidth: 5 },
  topLeft: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0, borderTopLeftRadius: 15 },
  topRight: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0, borderTopRightRadius: 15 },
  bottomLeft: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0, borderBottomLeftRadius: 15 },
  bottomRight: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0, borderBottomRightRadius: 15 },
  laserLine: { position: 'absolute', left: '5%', right: '5%', height: 3, backgroundColor: '#00FFCC', shadowColor: '#00FFCC', shadowRadius: 10, elevation: 5 },
  scannedLabel: { position: 'absolute', bottom: -50, backgroundColor: 'rgba(19, 78, 72, 0.9)', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, flexDirection: 'row', alignItems: 'center', gap: 10 },
  scannedText: { color: '#FFF', fontWeight: '700' },
  invoiceSection: { flex: 4, padding: 20, borderTopLeftRadius: 30, borderTopRightRadius: 30, marginTop: -20 },
  invoiceHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  invoiceTitle: { fontSize: 16, fontWeight: '800' },
  clearText: { color: '#FF4D4F', fontWeight: '600', fontSize: 13 },
  itemsList: { flex: 1 },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 15, fontWeight: '700' },
  itemCategory: { fontSize: 12, color: '#888', marginTop: 2 },
  qtyBox: { alignItems: 'flex-end' },
  qtyText: { fontSize: 15, fontWeight: '800' },
  subPrice: { fontSize: 12, color: '#134E48', fontWeight: '600' },
  emptyState: { alignItems: 'center', marginTop: 40, opacity: 0.5 },
  emptyText: { color: '#999', marginTop: 10, fontSize: 14, fontStyle: 'italic' },
  invoiceFooter: { paddingTop: 15, borderTopWidth: 1 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  totalLabel: { fontSize: 14, color: '#888', fontWeight: '700' },
  totalValue: { fontSize: 24, fontWeight: '900', color: '#134E48' },
  addInvoiceBtn: { backgroundColor: '#134E48', padding: 18, borderRadius: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 },
  addInvoiceText: { color: '#FFF', fontWeight: '800', fontSize: 16 },
});

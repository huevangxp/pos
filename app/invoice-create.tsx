import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput, 
  Platform, 
  Dimensions 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import Animated, { FadeInRight, FadeOutLeft, Layout } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface InvoiceItem {
  id: string;
  name: string;
  emoji: string;
  unitPrice: number;
  quantity: number;
}

interface Customer {
  id: string;
  name: string;
  phone: string;
  address: string;
}

const MOCK_ITEMS: InvoiceItem[] = [
  { id: '1', name: 'Drinking Water 500ml', emoji: '💧', unitPrice: 5000, quantity: 12 },
  { id: '2', name: 'Instant Noodles (Box)', emoji: '🍜', unitPrice: 45000, quantity: 24 },
  { id: '3', name: 'Fish Sauce 750ml', emoji: '🍾', unitPrice: 12000, quantity: 6 },
];

const MOCK_CUSTOMER: Customer = {
  id: 'C-001',
  name: 'Vang Vieng Mini Mart',
  phone: '+856 20 55XX XXXX',
  address: 'Ban Meuang, Vang Vieng, Lao PDR',
};

export default function CreateInvoiceScreen() {
  const router = useRouter();
  const [items, setItems] = useState<InvoiceItem[]>(MOCK_ITEMS);
  const [customer, setCustomer] = useState<Customer>(MOCK_CUSTOMER);
  const [discount, setDiscount] = useState<string>('0');

  const subtotal = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  const discountVal = parseFloat(discount) || 0;
  const grandTotal = subtotal * (1 - discountVal / 100);

  const updateQty = (id: string, delta: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setItems(prev => prev.map(i => 
      i.id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i
    ));
  };

  const removeItem = (id: string) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const handleShare = () => {
    console.log("Generating PDF and sharing...");
    alert("Exporting Invoice #INV-1049 as PDF...");
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* 1. Invoice Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerBrand}>StockLao</Text>
          <Text style={styles.headerSubtitle}>HV North Warehouse</Text>
        </View>
        <View style={styles.headerRight}>
          <Text style={styles.headerLabel}>INVOICE</Text>
          <Text style={styles.headerInvNo}>#INV-1049</Text>
          <Text style={styles.headerDate}>22 Mar 2026</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* 2a. Customer Selector Card */}
        <TouchableOpacity style={styles.card}>
          <View style={styles.customerAvatar}>
            <Text style={styles.avatarEmoji}>👤</Text>
          </View>
          <View style={styles.customerInfo}>
            <Text style={styles.customerName}>{customer.name}</Text>
            <Text style={styles.customerSub}>{customer.phone} • {customer.address}</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>

        {/* 2b. Product Line Items Table */}
        <View style={[styles.card, { padding: 0, overflow: 'hidden' }]}>
          <View style={styles.tableHeader}>
            <Text style={[styles.th, { flex: 1 }]}>Product</Text>
            <Text style={[styles.th, { width: 70, textAlign: 'center' }]}>Qty</Text>
            <Text style={[styles.th, { width: 85, textAlign: 'right' }]}>Price</Text>
            <Text style={[styles.th, { width: 30 }]}></Text>
          </View>

          {items.map((item) => (
            <Animated.View 
              key={item.id} 
              entering={FadeInRight} 
              exiting={FadeOutLeft} 
              layout={Layout.springify()}
              style={styles.itemRow}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.itemName} numberOfLines={1}>{item.emoji} {item.name}</Text>
                <Text style={styles.itemUnitPrice}>{item.unitPrice.toLocaleString()} ₭ / unit</Text>
              </View>
              
              <View style={styles.qtyAdjuster}>
                <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQty(item.id, -1)}>
                  <Text style={styles.qtyBtnText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.qtyText}>{item.quantity}</Text>
                <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQty(item.id, 1)}>
                  <Text style={styles.qtyBtnText}>+</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.lineTotal}>{(item.unitPrice * item.quantity).toLocaleString()}</Text>
              
              <TouchableOpacity style={styles.deleteBtn} onPress={() => removeItem(item.id)}>
                <Text style={styles.deleteBtnText}>×</Text>
              </TouchableOpacity>
            </Animated.View>
          ))}

          <TouchableOpacity style={styles.addRow}>
            <Ionicons name="add-circle-outline" size={18} color="#6B6B65" />
            <Text style={styles.addRowText}>Add product / Scan barcode...</Text>
          </TouchableOpacity>
        </View>

        {/* 2c. Totals Card */}
        <View style={styles.card}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Subtotal</Text>
            <Text style={styles.totalValMono}>{subtotal.toLocaleString()} ₭</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Discount</Text>
            <View style={styles.discountInputRow}>
              <TextInput 
                style={styles.discountInput} 
                value={discount} 
                onChangeText={setDiscount}
                keyboardType="numeric"
              />
              <Text style={styles.discountPercent}> %</Text>
              <Text style={styles.discountAmount}>− {(subtotal * discountVal / 100).toLocaleString()}</Text>
            </View>
          </View>
          
          <View style={styles.dashedDivider} />
          
          <View style={styles.totalRow}>
            <Text style={styles.grandTotalLabel}>Grand Total</Text>
            <Text style={styles.grandTotalValue}>{grandTotal.toLocaleString()} ₭</Text>
          </View>
        </View>

        {/* 2d. Info Notice Bar */}
        <View style={styles.infoBar}>
          <Text style={styles.infoEmoji}>💡</Text>
          <Text style={styles.infoText}>
            Invoice will be saved and can be exported as PDF or shared via WhatsApp / Telegram instantly
          </Text>
        </View>

        {/* 2e. Receipt Preview Card */}
        <View style={styles.receiptContainer}>
          <View style={styles.tornEdgeTop}>{Array(10).fill(0).map((_, i) => <View key={i} style={styles.notch} />)}</View>
          <View style={styles.receiptBody}>
             <Text style={styles.receiptShopName}>HV North Warehouse</Text>
             <Text style={styles.receiptShopAddress}>Rue 13 North, Luang Prabang, Lao PDR</Text>
             
             <View style={styles.receiptDashed} />
             
             <View style={styles.receiptMetaRow}><Text style={styles.metaLabel}>Invoice No:</Text><Text style={styles.metaVal}>#INV-1049</Text></View>
             <View style={styles.receiptMetaRow}><Text style={styles.metaLabel}>Date:</Text><Text style={styles.metaVal}>22/03/2026</Text></View>
             <View style={styles.receiptMetaRow}><Text style={styles.metaLabel}>Customer:</Text><Text style={styles.metaVal}>{customer.name}</Text></View>
             
             <View style={styles.receiptDashed} />
             
             {items.map(i => (
               <View key={i.id} style={styles.receiptItem}>
                 <Text style={styles.rItemName}>{i.name} × {i.quantity}</Text>
                 <Text style={styles.rItemPrice}>{(i.unitPrice * i.quantity).toLocaleString()} ₭</Text>
               </View>
             ))}
             
             <View style={styles.receiptDashed} />
             
             <View style={styles.receiptTotalRow}>
                <Text style={styles.rTotalLabel}>TOTAL</Text>
                <Text style={styles.rTotalVal}>{grandTotal.toLocaleString()} ₭</Text>
             </View>

             <View style={styles.qrSquare}>
                <Text style={styles.qrEmoji}>▦</Text>
             </View>
             <Text style={styles.qrLabel}>SCAN TO VIEW INVOICE</Text>
          </View>
          <View style={styles.tornEdgeBottom}>{Array(10).fill(0).map((_, i) => <View key={i} style={styles.notch} />)}</View>
        </View>

      </ScrollView>

      {/* 3. Bottom Actions */}
      <View style={styles.actionFooter}>
        <TouchableOpacity style={styles.outlineBtn} onPress={handleShare}>
           <Text style={styles.outlineBtnText}>📤 Share / PDF</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filledBtn} onPress={() => alert("Proceeding to payment...")}>
           <Text style={styles.filledBtnText}>💳 Proceed to Payment</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F0EB' },
  header: { 
    backgroundColor: '#1A4D3E', 
    paddingTop: Platform.OS === 'ios' ? 60 : 40, 
    paddingBottom: 16, 
    paddingHorizontal: 16, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'flex-end' 
  },
  headerBrand: { color: '#FFF', fontSize: 20, fontWeight: '800' },
  headerSubtitle: { color: 'rgba(255,255,255,0.6)', fontSize: 10, marginTop: 2 },
  headerRight: { alignItems: 'flex-end' },
  headerLabel: { color: 'rgba(255,255,255,0.5)', fontSize: 9, fontWeight: '700' },
  headerInvNo: { color: '#FFF', fontSize: 13, fontWeight: '700', fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' },
  headerDate: { color: 'rgba(255,255,255,0.5)', fontSize: 9, marginTop: 2 },
  
  scrollContent: { padding: 12, paddingBottom: 120 },
  card: { backgroundColor: '#FFF', borderRadius: 14, padding: 12, marginBottom: 12, flexDirection: 'row', alignItems: 'center' },
  
  customerAvatar: { width: 36, height: 36, borderRadius: 18, borderStyle: 'dashed', borderWidth: 1.5, borderColor: '#D0CEC7', justifyContent: 'center', alignItems: 'center' },
  avatarEmoji: { color: '#A8A8A2', fontSize: 16 },
  customerInfo: { flex: 1, marginLeft: 12 },
  customerName: { fontSize: 13, fontWeight: '600', color: '#333' },
  customerSub: { fontSize: 10, color: '#6B6B65', marginTop: 2 },
  chevron: { color: '#A8A8A2', fontSize: 18, marginLeft: 8 },

  tableHeader: { backgroundColor: '#F8F7F4', flexDirection: 'row', padding: 10, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  th: { fontSize: 10, fontWeight: '700', color: '#A8A8A2', textTransform: 'uppercase' },
  itemRow: { flexDirection: 'row', alignItems: 'center', padding: 10, borderBottomWidth: 1, borderBottomColor: '#FDFDFD' },
  itemName: { fontSize: 12, fontWeight: '600', color: '#333' },
  itemUnitPrice: { fontSize: 9, color: '#6B6B65', marginTop: 2 },
  qtyAdjuster: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E8E8E6', borderRadius: 6, width: 66, overflow: 'hidden' },
  qtyBtn: { width: 22, height: 22, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F9F9F8' },
  qtyBtnText: { fontSize: 12, fontWeight: '600', color: '#6B6B65' },
  qtyText: { flex: 1, textAlign: 'center', fontSize: 11, fontWeight: '700', color: '#333' },
  lineTotal: { width: 75, textAlign: 'right', fontSize: 12, fontWeight: '700', color: '#2D7A5F', fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' },
  deleteBtn: { padding: 4, marginLeft: 4 },
  deleteBtnText: { color: '#D94F3D', fontSize: 16, fontWeight: '600' },
  addRow: { borderTopWidth: 1, borderTopColor: '#F0F0F0', borderStyle: 'dashed', padding: 12, flexDirection: 'row', alignItems: 'center', gap: 6 },
  addRowText: { color: '#6B6B65', fontSize: 11 },

  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', paddingVertical: 4 },
  totalLabel: { fontSize: 12, color: '#6B6B65' },
  totalValMono: { fontSize: 13, fontWeight: '600', color: '#333', fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' },
  discountInputRow: { flexDirection: 'row', alignItems: 'center' },
  discountInput: { borderBottomWidth: 1, borderBottomColor: '#E8E8E6', width: 30, textAlign: 'center', fontSize: 12, fontWeight: '700', color: '#D94F3D' },
  discountPercent: { fontSize: 12, color: '#D94F3D', marginRight: 10 },
  discountAmount: { fontSize: 11, color: '#D94F3D', fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' },
  dashedDivider: { width: '100%', borderTopWidth: 1, borderTopColor: '#F0F0F0', borderStyle: 'dashed', marginVertical: 12 },
  grandTotalLabel: { fontSize: 14, fontWeight: '700', color: '#333' },
  grandTotalValue: { fontSize: 18, fontWeight: '800', color: '#1A4D3E', fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' },

  infoBar: { backgroundColor: '#EBF0FA', borderRadius: 10, borderWidth: 1, borderColor: '#B8CCEF', padding: 12, flexDirection: 'row', gap: 8, marginBottom: 20 },
  infoEmoji: { fontSize: 14 },
  infoText: { flex: 1, fontSize: 11, color: '#2B5EA7', lineHeight: 16 },

  receiptContainer: { marginTop: 10 },
  tornEdgeTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: -4, zIndex: 1 },
  tornEdgeBottom: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -4 },
  notch: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#F2F0EB' },
  receiptBody: { backgroundColor: '#FFF', padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  receiptShopName: { fontSize: 14, fontWeight: '800', textAlign: 'center', color: '#333' },
  receiptShopAddress: { fontSize: 9, color: '#6B6B65', textAlign: 'center', marginTop: 2 },
  receiptDashed: { width: '100%', borderTopWidth: 1, borderTopColor: '#EEE', borderStyle: 'dashed', marginVertical: 12 },
  receiptMetaRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  metaLabel: { fontSize: 10, color: '#A8A8A2' },
  metaVal: { fontSize: 10, fontWeight: '600', color: '#333' },
  receiptItem: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  rItemName: { fontSize: 10, color: '#555' },
  rItemPrice: { fontSize: 10, fontWeight: '600', color: '#333' },
  receiptTotalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  rTotalLabel: { fontSize: 12, fontWeight: '800', color: '#333' },
  rTotalVal: { fontSize: 14, fontWeight: '800', color: '#1A4D3E' },
  qrSquare: { width: 60, height: 60, backgroundColor: '#F8F9FA', borderRadius: 8, alignSelf: 'center', marginTop: 20, justifyContent: 'center', alignItems: 'center' },
  qrEmoji: { fontSize: 24, color: '#CCC' },
  qrLabel: { textAlign: 'center', color: '#A8A8A2', fontSize: 8, marginTop: 6, fontWeight: '700' },

  actionFooter: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, backgroundColor: '#FFF', borderTopWidth: 1, borderTopColor: '#F0F0F0', flexDirection: 'row', gap: 10 },
  outlineBtn: { flex: 1, padding: 16, borderRadius: 14, borderWidth: 1.5, borderColor: '#2D7A5F', alignItems: 'center' },
  outlineBtnText: { color: '#2D7A5F', fontWeight: '800', fontSize: 13 },
  filledBtn: { flex: 1.2, padding: 16, borderRadius: 14, backgroundColor: '#1A4D3E', alignItems: 'center' },
  filledBtnText: { color: '#FFF', fontWeight: '800', fontSize: 13 },
});

import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';

const { width } = Dimensions.get('window');

const REPORT_PERIODS = ['ມື້ນີ້', 'ອາທິດນີ້', 'ເດືອນນີ້', 'ທັງໝົດ'];

export default function ReportsScreen() {
  const [period, setPeriod] = useState('ມື້ນີ້');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ລາຍງານການຂາຍ</Text>
        <TouchableOpacity style={styles.downloadBtn}>
          <Ionicons name="download-outline" size={22} color="#134E48" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Period Selector */}
        <View style={styles.filterContainer}>
          {REPORT_PERIODS.map(p => (
            <TouchableOpacity 
              key={p}
              style={[styles.filterChip, period === p && styles.filterChipActive]}
              onPress={() => setPeriod(p)}
            >
              <Text style={[styles.filterText, period === p && styles.filterTextActive]}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Financial Overview */}
        <View style={styles.mainStatsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>ຍອດຂາຍທັງໝົດ</Text>
            <Text style={styles.statValue}>15.2 ລ້ານ</Text>
            <View style={styles.trendRow}>
              <Ionicons name="arrow-up-outline" size={14} color="#52C41A" />
              <Text style={styles.trendText}>+8.5%</Text>
            </View>
          </View>
          <View style={[styles.statBox, { borderLeftWidth: 1, borderLeftColor: '#F0F0F0' }]}>
            <Text style={styles.statLabel}>ກຳໄລສຸດທິ</Text>
            <Text style={styles.statValue}>4.8 ລ້ານ</Text>
            <View style={styles.trendRow}>
              <Ionicons name="arrow-up-outline" size={14} color="#52C41A" />
              <Text style={styles.trendText}>+12%</Text>
            </View>
          </View>
        </View>

        {/* Secondary Stats */}
        <View style={styles.metricsGrid}>
          <MetricCard 
            icon={<Ionicons name="receipt-outline" size={24} color="#134E48" />}
            label="ຈຳນວນບິນ"
            value="128"
          />
          <MetricCard 
            icon={<Ionicons name="people-outline" size={24} color="#134E48" />}
            label="ລູກຄ້າໃໝ່"
            value="32"
          />
        </View>

        {/* Category Breakdown */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>ແບ່ງຕາມໝວດໝູ່</Text>
          <TouchableOpacity><Text style={styles.seeAll}>ເບິ່ງທັງໝົດ</Text></TouchableOpacity>
        </View>

        <View style={styles.breakdownCard}>
          <CategoryRow label="ກາເຟ" amount="8.2 ລ້ານ" percent={0.65} color="#134E48" />
          <CategoryRow label="ອາຫານ" amount="4.5 ລ້ານ" percent={0.45} color="#D48806" />
          <CategoryRow label="ຊານົມ" amount="2.5 ລ້ານ" percent={0.25} color="#096DD9" />
        </View>

        {/* Best Sellers */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>ສິນຄ້າຂາຍດີ</Text>
        </View>

        <View style={styles.listContainer}>
          <BestSellerItem rank={1} name="Iced Latte" sales="450 ຈອກ" />
          <BestSellerItem rank={2} name="Green Tea Matcha" sales="320 ຈອກ" />
          <BestSellerItem rank={3} name="Pizza Seafood" sales="110 ຖາດ" />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

function MetricCard({ icon, label, value }: any) {
  return (
    <View style={styles.metricCard}>
      <View style={styles.metricIconBg}>{icon}</View>
      <View>
        <Text style={styles.metricLabel}>{label}</Text>
        <Text style={styles.metricValue}>{value}</Text>
      </View>
    </View>
  );
}

function CategoryRow({ label, amount, percent, color }: any) {
  return (
    <View style={styles.catRow}>
      <View style={styles.catInfo}>
        <Text style={styles.catLabel}>{label}</Text>
        <Text style={styles.catAmount}>{amount}</Text>
      </View>
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: `${percent * 100}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

function BestSellerItem({ rank, name, sales }: any) {
  return (
    <View style={styles.sellerItem}>
      <View style={styles.rankCircle}><Text style={styles.rankText}>{rank}</Text></View>
      <View style={{ flex: 1 }}>
        <Text style={styles.sellerName}>{name}</Text>
        <Text style={styles.sellerValue}>ຍອດຂາຍ: {sales}</Text>
      </View>
      <Ionicons name="trending-up" size={20} color="#52C41A" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF9F6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFF',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#333',
  },
  downloadBtn: {
    padding: 8,
    backgroundColor: '#E7F2F1',
    borderRadius: 12,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
  },
  filterChipActive: {
    backgroundColor: '#134E48',
  },
  filterText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#FFF',
  },
  mainStatsContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    borderRadius: 24,
    paddingVertical: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#888',
    marginBottom: 8,
    fontWeight: '600',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#134E48',
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    backgroundColor: '#F6FFED',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  trendText: {
    fontSize: 10,
    color: '#52C41A',
    fontWeight: '700',
    marginLeft: 2,
  },
  metricsGrid: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  metricCard: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  metricIconBg: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#E7F2F1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
  },
  metricValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#333',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  seeAll: {
    fontSize: 13,
    color: '#134E48',
    fontWeight: '600',
  },
  breakdownCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    padding: 20,
    borderRadius: 20,
  },
  catRow: {
    marginBottom: 20,
  },
  catInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  catLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444',
  },
  catAmount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#134E48',
  },
  progressBarBg: {
    height: 8,
    backgroundColor: '#F5F5F5',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  listContainer: {
    marginHorizontal: 16,
    gap: 10,
  },
  sellerItem: {
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  rankCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rankText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#666',
  },
  sellerName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#333',
  },
  sellerValue: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
});

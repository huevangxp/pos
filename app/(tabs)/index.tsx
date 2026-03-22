import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { AppProvider, useAppContext } from '@/context/app-context';
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View>
            <View style={styles.greetingHeader}>
              <Text style={styles.greetingText}>ສະບາຍດີ, ສົມສັກ</Text>
              <Text style={styles.emoji}> 👋</Text>
            </View>
            <Text style={styles.subGreetingText}>
              ຮ້ານທ່ານສົມສັກ • ວັນທີ 22 ມີນາ 2026
            </Text>
          </View>
          <TouchableOpacity style={styles.profileButton}>
            <View style={styles.profileCircle}>
              <Text style={styles.profileInitials}>ສສ</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Sales Chart Section */}
        <View style={styles.chartSection}>
          <View style={styles.chartHeader}>
            <View>
              <Text style={styles.chartTitle}>ລາຍງານຍອດຂາຍ 7 ວັນ</Text>
              <Text style={styles.chartSubtitle}>ອາທິດນີ້ (ລວມ 15.2 ລ້ານ)</Text>
            </View>
            <View style={styles.chartLegend}>
              <View style={styles.legendDot} />
              <Text style={styles.legendText}>ຍອດຂາຍ</Text>
            </View>
          </View>

          <View style={styles.chartContainer}>
            <View style={styles.chartBars}>
              <Bar height={40} label="ຈ" />
              <Bar height={60} label="ອ" />
              <Bar height={35} label="ພ" />
              <Bar height={85} label="ພຫ" isToday />
              <Bar height={55} label="ສ" />
              <Bar height={70} label="ສ" />
              <Bar height={50} label="ອ" />
            </View>
          </View>
        </View>

        {/* Summary Title */}
        <Text style={styles.sectionTitle}>ສະຫຼຸບວັນນີ້</Text>

        {/* Summary Grid */}
        <View style={styles.gridContainer}>
          <SummaryCard
            icon={
              <MaterialCommunityIcons
                name="hand-coin"
                size={24}
                color="#D48806"
              />
            }
            iconBg="#FFFB8F"
            value="2.4"
            unit="ລ້ານ"
            label="ຍອດຂາຍ (₭)"
            trend="+ 12%"
            trendColor="#52C41A"
            trendBg="#F6FFED"
          />
          <SummaryCard
            icon={
              <MaterialCommunityIcons
                name="package-variant-closed"
                size={24}
                color="#D46B08"
              />
            }
            iconBg="#FFE7BA"
            value="1,248"
            unit=""
            label="ສິນຄ້າທັງໝົດ"
            trend="▲ 3 ລາຍການ"
            trendColor="#52C41A"
            trendBg="#F6FFED"
          />
          <SummaryCard
            icon={<Ionicons name="warning" size={24} color="#D4380D" />}
            iconBg="#FFF1F0"
            value="5"
            unit=""
            label="ສິນຄ້າໃກ້ໝົດ"
            trend="▼ ຮີບດ່ວນ"
            trendColor="#F5222D"
            trendBg="#FFF1F0"
          />
          <SummaryCard
            icon={
              <MaterialCommunityIcons
                name="file-document"
                size={24}
                color="#096DD9"
              />
            }
            iconBg="#E6F7FF"
            value="38"
            unit=""
            label="ໃບເກັບເງິນ"
            trend="▲ 8 ບິນ"
            trendColor="#52C41A"
            trendBg="#F6FFED"
          />
        </View>

        {/* Quick Tools Title */}
        <Text style={styles.sectionTitle}>ເຄື່ອງມືດ່ວນ</Text>

        {/* Quick Tools List */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.toolsList}
        >
          <ToolItem
            icon={<Ionicons name="camera" size={28} color="#555" />}
            label="ສະແກນ Barcode"
            onPress={() => router.push('/scanner')}
          />
          <ToolItem
            icon={
              <MaterialCommunityIcons
                name="package-down"
                size={28}
                color="#D4380D"
              />
            }
            label="ຮັບສິນຄ້າ"
          />
          <ToolItem
            icon={
              <MaterialCommunityIcons
                name="package-up"
                size={28}
                color="#096DD9"
              />
            }
            label="ຈ່າຍສິນຄ້າ"
          />
          <ToolItem
            icon={
              <MaterialCommunityIcons name="file-plus" size={28} color="#555" />
            }
            label="ສ້າງ Invoice"
          />
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
}

function SummaryCard({
  icon,
  iconBg,
  value,
  unit,
  label,
  trend,
  trendColor,
  trendBg,
}: any) {
  return (
    <View style={styles.card}>
      <View style={[styles.cardIconBox, { backgroundColor: iconBg }]}>
        {icon}
      </View>
      <View style={styles.cardValueContainer}>
        <Text style={styles.cardValue}>{value}</Text>
        {unit ? <Text style={styles.cardUnit}> {unit}</Text> : null}
      </View>
      <Text style={styles.cardLabel}>{label}</Text>
      <View style={[styles.trendBadge, { backgroundColor: trendBg }]}>
        <Text style={[styles.trendText, { color: trendColor }]}>{trend}</Text>
      </View>
    </View>
  );
}

function ToolItem({ icon, label, onPress }: any) {
  return (
    <TouchableOpacity style={styles.toolCard} onPress={onPress}>
      <View style={styles.toolIconBox}>{icon}</View>
      <Text style={styles.toolLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

function Bar({ height, label, isToday }: any) {
  return (
    <View style={styles.barWrapper}>
      <View style={[styles.barContainer]}>
        <View
          style={[
            styles.barFilled,
            {
              height: height,
              backgroundColor: isToday ? "#134E48" : "#EEE",
            },
          ]}
        />
      </View>
      <Text style={[styles.barLabel, isToday && styles.barLabelActive]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF9F6",
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#FFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  greetingHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  greetingText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#333",
    fontFamily: Platform.OS === "ios" ? "Lao Sangam MN" : "sans-serif-medium",
  },
  emoji: {
    fontSize: 20,
  },
  subGreetingText: {
    fontSize: 13,
    color: "#888",
    marginTop: 4,
  },
  profileButton: {
    padding: 2,
  },
  profileCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#134E48",
    justifyContent: "center",
    alignItems: "center",
  },
  profileInitials: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  alertContainer: {
    margin: 16,
    padding: 12,
    backgroundColor: "rgba(255, 127, 0, 0.08)",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 127, 0, 0.2)",
  },
  alertIcon: {
    marginRight: 10,
  },
  orangeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FF7A00",
  },
  alertText: {
    flex: 1,
    fontSize: 13,
    color: "#8C4D00",
    fontWeight: "500",
  },
  alertBadge: {
    backgroundColor: "#FFE7BA",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  alertBadgeText: {
    fontSize: 11,
    color: "#D46B08",
    fontWeight: "bold",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginHorizontal: 16,
    marginTop: 10,
    marginBottom: 12,
    color: "#444",
  },
  chartSection: {
    backgroundColor: "#FFF",
    margin: 16,
    padding: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  chartHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 30,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
  },
  chartSubtitle: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
  chartLegend: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  legendDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#134E48",
    marginRight: 6,
  },
  legendText: {
    fontSize: 10,
    color: "#666",
    fontWeight: "600",
  },
  chartContainer: {
    height: 120,
    justifyContent: "flex-end",
  },
  chartBars: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  barWrapper: {
    alignItems: "center",
    flex: 1,
  },
  barContainer: {
    height: 100,
    width: 12,
    backgroundColor: "#F8F9FA",
    borderRadius: 10,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  barFilled: {
    width: "100%",
    borderRadius: 10,
  },
  barLabel: {
    fontSize: 11,
    color: "#BBB",
    marginTop: 10,
    fontWeight: "600",
  },
  barLabelActive: {
    color: "#134E48",
    fontWeight: "bold",
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 8,
  },
  card: {
    width: (width - 48) / 2,
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    margin: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  cardValueContainer: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  cardValue: {
    fontSize: 24,
    fontWeight: "800",
    color: "#222",
  },
  cardUnit: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  cardLabel: {
    fontSize: 13,
    color: "#888",
    marginTop: 4,
    marginBottom: 10,
  },
  trendBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  trendText: {
    fontSize: 11,
    fontWeight: "700",
  },
  toolsList: {
    paddingLeft: 16,
  },
  toolCard: {
    width: 90,
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 1,
    marginBottom: 20,
  },
  toolIconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  toolLabel: {
    fontSize: 11,
    color: "#555",
    textAlign: "center",
    fontWeight: "500",
  },
});

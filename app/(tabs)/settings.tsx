import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Modal, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '@/context/app-context';
import { useState } from 'react';
import { useRouter } from 'expo-router';

const LANGUAGES = [
  { id: 'lao', name: 'ພາສາລາວ', flag: '🇱🇦' },
  { id: 'thai', name: 'ภาษาไทย', flag: '🇹🇭' },
  { id: 'eng', name: 'English', flag: '🇺🇸' },
  { id: 'chi', name: '中文', flag: '🇨🇳' },
  { id: 'vie', name: 'Tiếng Việt', flag: '🇻🇳' },
];

const CURRENCIES = [
  { id: 'LAK', name: 'LAK (₭)', symbol: '₭' },
  { id: 'USD', name: 'USD ($)', symbol: '$' },
  { id: 'THB', name: 'THB (฿)', symbol: '฿' },
];

export default function SettingsScreen() {
  const router = useRouter();
  const { theme, toggleTheme, language, setLanguage, currency, setCurrency, t } = useAppContext();
  const [langModalVisible, setLangModalVisible] = useState(false);
  const [currModalVisible, setCurrModalVisible] = useState(false);
  const isDark = theme === 'dark';

  const currentLang = LANGUAGES.find(l => l.id === language) || LANGUAGES[2];
  const currentCurr = CURRENCIES.find(c => c.id === currency) || CURRENCIES[0];

  const bgColor = isDark ? '#151718' : '#FAF9F6';
  const cardColor = isDark ? '#1E2123' : '#FFF';
  const textColor = isDark ? '#ECEDEE' : '#333';
  const subTextColor = isDark ? '#9BA1A6' : '#888';
  const borderColor = isDark ? '#333' : '#F0F0F0';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]}>
      <View style={[styles.header, { backgroundColor: cardColor, borderBottomColor: borderColor }]}>
        <Text style={[styles.headerTitle, { color: textColor }]}>{t('settings')}</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Profile */}
        <View style={[styles.profileSection, { backgroundColor: cardColor }]}>
          <View style={styles.profileImage}>
            <Text style={styles.profileInitial}>ສສ</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.userName, { color: textColor }]}>ສົມສັກ ສີຫາລາດ</Text>
            <Text style={[styles.userRole, { color: subTextColor }]}>ເຈົ້າຂອງຮ້ານ (Admin)</Text>
          </View>
        </View>

        {/* Configurations */}
        <Text style={styles.sectionLabel}>ການຕັ້ງຄ່າທົ່ວໄປ (General)</Text>
        <View style={[styles.groupContainer, { backgroundColor: cardColor }]}>
          
          {/* Language Selection */}
          <TouchableOpacity 
            style={styles.settingRow} 
            onPress={() => setLangModalVisible(true)}
          >
            <View style={styles.settingLabelIcon}>
              <View style={[styles.iconBox, { backgroundColor: '#F0F0F0' }]}>
                <Ionicons name="language-outline" size={20} color="#333" />
              </View>
              <Text style={[styles.settingLabel, { color: textColor }]}>{t('language')}</Text>
            </View>
            <View style={styles.valueRow}>
              <Text style={styles.langFlag}>{currentLang.flag}</Text>
              <Text style={[styles.settingValue, { color: '#096DD9' }]}>{currentLang.name}</Text>
              <Ionicons name="chevron-down" size={18} color="#CCC" />
            </View>
          </TouchableOpacity>

          {/* Currency Selection */}
          <TouchableOpacity 
            style={[styles.settingRow, { borderTopWidth: 1, borderTopColor: borderColor }]} 
            onPress={() => setCurrModalVisible(true)}
          >
            <View style={styles.settingLabelIcon}>
              <View style={[styles.iconBox, { backgroundColor: '#F0F0F0' }]}>
                <Ionicons name="cash-outline" size={20} color="#333" />
              </View>
              <Text style={[styles.settingLabel, { color: textColor }]}>{t('currency')}</Text>
            </View>
            <View style={styles.valueRow}>
              <Text style={[styles.settingValue, { color: '#134E48' }]}>{currentCurr.name}</Text>
              <Ionicons name="chevron-down" size={18} color="#CCC" />
            </View>
          </TouchableOpacity>

          {/* Store Info Link */}
          <TouchableOpacity 
            style={[styles.settingRow, { borderTopWidth: 1, borderTopColor: borderColor }]} 
            onPress={() => router.push('/settings-menu/store-info')}
          >
            <View style={styles.settingLabelIcon}>
              <View style={[styles.iconBox, { backgroundColor: '#F0F0F0' }]}>
                <Ionicons name="storefront-outline" size={20} color="#333" />
              </View>
              <Text style={[styles.settingLabel, { color: textColor }]}>ຂໍ້ມູນຮ້ານຄ້າ (Store Info)</Text>
            </View>
            <View style={styles.valueRow}>
              <Ionicons name="chevron-forward" size={18} color="#CCC" />
            </View>
          </TouchableOpacity>

          {/* Printer Settings Link */}
          <TouchableOpacity 
            style={[styles.settingRow, { borderTopWidth: 1, borderTopColor: borderColor }]} 
            onPress={() => router.push('/settings-menu/printer')}
          >
            <View style={styles.settingLabelIcon}>
              <View style={[styles.iconBox, { backgroundColor: '#F0F0F0' }]}>
                <Ionicons name="print-outline" size={20} color="#333" />
              </View>
              <Text style={[styles.settingLabel, { color: textColor }]}>ຕັ້ງຄ່າເຄື່ອງພິມ (Printer)</Text>
            </View>
            <View style={styles.valueRow}>
              <Ionicons name="chevron-forward" size={18} color="#CCC" />
            </View>
          </TouchableOpacity>

          {/* Dark Mode Toggle */}
          <View style={[styles.settingRow, { borderTopWidth: 1, borderTopColor: borderColor }]}>
            <View style={styles.settingLabelIcon}>
              <View style={[styles.iconBox, { backgroundColor: isDark ? '#333' : '#F0F0F0' }]}>
                <Ionicons name={isDark ? "moon" : "sunny-outline"} size={20} color={isDark ? "#FFD700" : "#333"} />
              </View>
              <Text style={[styles.settingLabel, { color: textColor }]}>{t('dark_mode')}</Text>
            </View>
            <Switch 
              value={isDark} 
              onValueChange={toggleTheme}
              trackColor={{ false: '#DDD', true: '#134E48' }}
            />
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity style={[styles.logoutBtn, { backgroundColor: cardColor, borderColor: isDark ? '#400' : '#FEE2E2' }]}>
          <Ionicons name="log-out-outline" size={20} color="#F5222D" />
          <Text style={styles.logoutText}>{t('logout')}</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* Language Picker Modal */}
      <Modal visible={langModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.pickerContent, { backgroundColor: cardColor }]}>
            <Text style={[styles.modalTitle, { color: textColor }]}>ເລືອກພາສາ</Text>
            {LANGUAGES.map((lang) => (
              <TouchableOpacity
                key={lang.id}
                style={[styles.pickerItem, language === lang.id && styles.pickerItemActive]}
                onPress={() => {
                  setLanguage(lang.id as any);
                  setLangModalVisible(false);
                }}
              >
                <Text style={styles.langFlag}>{lang.flag}</Text>
                <Text style={[styles.pickerItemLabel, { color: textColor }]}>{lang.name}</Text>
                {language === lang.id && <Ionicons name="checkmark-circle" size={24} color="#134E48" />}
              </TouchableOpacity>
            ))}
            <TouchableOpacity 
              style={styles.closeBtn} 
              onPress={() => setLangModalVisible(false)}
            >
              <Text style={styles.closeBtnText}>ປິດ</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Currency Picker Modal */}
      <Modal visible={currModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.pickerContent, { backgroundColor: cardColor }]}>
            <Text style={[styles.modalTitle, { color: textColor }]}>ເລືອກສະກຸນເງິນ</Text>
            {CURRENCIES.map((curr) => (
              <TouchableOpacity
                key={curr.id}
                style={[styles.pickerItem, currency === curr.id && styles.pickerItemActive]}
                onPress={() => {
                  setCurrency(curr.id as any);
                  setCurrModalVisible(false);
                }}
              >
                <Text style={[styles.pickerItemLabel, { color: textColor, flex: 1 }]}>{curr.name}</Text>
                {currency === curr.id && <Ionicons name="checkmark-circle" size={24} color="#134E48" />}
              </TouchableOpacity>
            ))}
            <TouchableOpacity 
              style={styles.closeBtn} 
              onPress={() => setCurrModalVisible(false)}
            >
              <Text style={styles.closeBtnText}>ປິດ</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function SettingItem({ icon, label, value, themeProps }: any) {
  return (
    <TouchableOpacity
      style={[
        styles.settingRow,
        { borderTopWidth: 1, borderTopColor: themeProps.borderColor },
      ]}
    >
      <View style={styles.settingLabelIcon}>
        <View style={[styles.iconBox, { backgroundColor: "#F0F0F0" }]}>
          <Ionicons name={icon} size={20} color="#333" />
        </View>
        <Text style={[styles.settingLabel, { color: themeProps.textColor }]}>
          {label}
        </Text>
      </View>
      <View style={styles.valueRow}>
        {value && (
          <Text style={[styles.settingValue, { color: "#134E48" }]}>
            {value}
          </Text>
        )}
        <Ionicons name="chevron-forward" size={18} color="#CCC" />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  profileSection: {
    margin: 16,
    padding: 20,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#134E48',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInitial: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFF',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 16,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
  },
  userRole: {
    fontSize: 13,
    marginTop: 4,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#999',
    marginLeft: 24,
    marginTop: 20,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  groupContainer: {
    marginHorizontal: 16,
    borderRadius: 20,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  settingLabelIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  langFlag: {
    fontSize: 18,
  },
  settingValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  logoutBtn: {
    margin: 16,
    marginTop: 30,
    padding: 18,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F5222D',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  pickerContent: {
    padding: 24,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingBottom: 40,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 20,
    textAlign: 'center',
  },
  pickerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
    gap: 15,
  },
  pickerItemActive: {
    backgroundColor: 'rgba(19, 78, 72, 0.05)',
  },
  pickerItemLabel: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  closeBtn: {
    marginTop: 20,
    backgroundColor: '#F5F5F5',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  closeBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#666',
  },
});

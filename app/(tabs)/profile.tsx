import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAuth } from '@/contexts/auth-context';

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();
  const colorScheme = useColorScheme() ?? 'light';
  const tint = useThemeColor({}, 'tint');
  const bg = useThemeColor({}, 'background');
  const text = useThemeColor({}, 'text');
  const muted = useThemeColor({}, 'icon');
  const cardBg = colorScheme === 'dark' ? '#1e2224' : '#f8f9fa';

  const handleLogout = async () => {
    await logout();
    router.replace('/(auth)/login');
  };

  if (!user) {
    router.replace('/(auth)/login');
    return null;
  }

  const menuItems = [
    { icon: 'person-outline' as const, label: 'Edit Profile', onPress: () => {} },
    { icon: 'receipt-long' as const, label: 'My Orders', onPress: () => router.push('/(tabs)/orders') },
    { icon: 'favorite-outline' as const, label: 'Wishlist', onPress: () => router.push('/(tabs)/wishlist') },
  ];

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text style={[styles.title, { color: text }]}>Profile</Text>
      </View>

      <View style={[styles.profileCard, { backgroundColor: cardBg }]}>
        <View style={[styles.avatar, { backgroundColor: tint + '30' }]}>
          <Text style={[styles.avatarText, { color: tint }]}>
            {user.name.charAt(0).toUpperCase()}
          </Text>
        </View>
        <Text style={[styles.userName, { color: text }]}>{user.name}</Text>
        <Text style={[styles.userEmail, { color: muted }]}>{user.email}</Text>
        <Pressable
          onPress={() => {}}
          style={[styles.editBtn, { borderColor: tint }]}
        >
          <Text style={[styles.editBtnText, { color: tint }]}>Edit Profile</Text>
        </Pressable>
      </View>

      <View style={[styles.menu, { backgroundColor: cardBg }]}>
        {menuItems.map((item) => (
          <Pressable
            key={item.label}
            onPress={item.onPress}
            style={[styles.menuItem, { borderBottomColor: muted + '20' }]}
          >
            <MaterialIcons name={item.icon} size={24} color={tint} />
            <Text style={[styles.menuLabel, { color: text }]}>{item.label}</Text>
            <MaterialIcons name="chevron-right" size={20} color={muted} />
          </Pressable>
        ))}
      </View>

      <Pressable
        onPress={handleLogout}
        style={[styles.logoutBtn, { borderColor: '#ef4444' }]}
      >
        <MaterialIcons name="logout" size={22} color="#ef4444" />
        <Text style={styles.logoutText}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 16 },
  title: { fontSize: 28, fontWeight: '700' },
  profileCard: {
    marginHorizontal: 20,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: { fontSize: 32, fontWeight: '700' },
  userName: { fontSize: 22, fontWeight: '700' },
  userEmail: { fontSize: 14, marginTop: 4 },
  editBtn: {
    marginTop: 16,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 2,
  },
  editBtnText: { fontSize: 15, fontWeight: '600' },
  menu: {
    marginHorizontal: 20,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    gap: 12,
  },
  menuLabel: { flex: 1, fontSize: 16 },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    gap: 8,
  },
  logoutText: { fontSize: 16, fontWeight: '600', color: '#ef4444' },
});

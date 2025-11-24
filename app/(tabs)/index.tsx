import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

const exercises = [
  { id: 1, title: 'Bài 1: Danh sách Sinh viên', screen: '/exercises/bai1' },
  { id: 2, title: 'Bài 2: Form Đăng nhập', screen: '/exercises/bai2' },
  { id: 3, title: 'Bài 3: Đồng hồ đếm ngược', screen: '/exercises/bai3' },
  { id: 4, title: 'Bài 4: Ứng dụng To-Do', screen: '/exercises/bai4' },
  { id: 5, title: 'Bài 5: Xem hình ảnh', screen: '/exercises/bai5' },
  { id: 6, title: 'Bài 6: Gọi API thời tiết', screen: '/exercises/bai6' },
  { id: 7, title: 'Bài 7: App 3 tab Navigation', screen: '/exercises/bai7' },
  { id: 8, title: 'Bài 8: Danh sách bài viết', screen: '/exercises/bai8' },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📚 Menu Bài Tập</Text>
        <Text style={styles.headerSubtitle}>Chọn bài tập bạn muốn xem</Text>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {exercises.map((exercise) => (
          <TouchableOpacity
            key={exercise.id}
            style={styles.card}
            onPress={() => router.push(exercise.screen as any)}
          >
            <Text style={styles.cardTitle}>{exercise.title}</Text>
            <Text style={styles.cardArrow}>→</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2196F3',
    padding: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  cardArrow: {
    fontSize: 24,
    color: '#2196F3',
  },
});

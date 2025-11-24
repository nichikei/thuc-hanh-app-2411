import { StyleSheet, View, Text, FlatList, TouchableOpacity, Linking } from 'react-native';

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  category: string;
  source: string;
}

const newsData: NewsItem[] = [
  {
    id: '1',
    title: 'React Native 0.75 Released',
    summary: 'Phiên bản mới với nhiều cải tiến về performance và developer experience',
    date: '2024-11-20',
    category: 'Technology',
    source: 'React Blog'
  },
  {
    id: '2',
    title: 'Expo SDK 52 ra mắt',
    summary: 'Hỗ trợ React Native 0.75, New Architecture và nhiều tính năng mới',
    date: '2024-11-18',
    category: 'Technology',
    source: 'Expo Blog'
  },
  {
    id: '3',
    title: 'TypeScript 5.6 Beta',
    summary: 'Cải thiện type inference và thêm nhiều features cho developers',
    date: '2024-11-15',
    category: 'Programming',
    source: 'TypeScript Blog'
  },
  {
    id: '4',
    title: 'AI trong Mobile Development',
    summary: 'Cách AI đang thay đổi cách chúng ta phát triển ứng dụng di động',
    date: '2024-11-10',
    category: 'AI & ML',
    source: 'TechCrunch'
  },
  {
    id: '5',
    title: 'Flutter vs React Native 2024',
    summary: 'So sánh chi tiết hai framework phát triển mobile app phổ biến nhất',
    date: '2024-11-08',
    category: 'Technology',
    source: 'Medium'
  },
  {
    id: '6',
    title: 'Best Practices for Mobile UX',
    summary: 'Các nguyên tắc thiết kế UX cho ứng dụng mobile hiện đại',
    date: '2024-11-05',
    category: 'Design',
    source: 'UX Design'
  },
  {
    id: '7',
    title: 'State Management Trends',
    summary: 'Zustand, Redux Toolkit, và các giải pháp quản lý state mới nhất',
    date: '2024-11-01',
    category: 'Programming',
    source: 'Dev.to'
  },
  {
    id: '8',
    title: 'Mobile App Security 2024',
    summary: 'Bảo mật ứng dụng mobile: Những điều cần biết và thực hành tốt nhất',
    date: '2024-10-28',
    category: 'Security',
    source: 'Security Weekly'
  },
  {
    id: '9',
    title: 'GraphQL vs REST APIs',
    summary: 'Lựa chọn API architecture phù hợp cho mobile app của bạn',
    date: '2024-10-25',
    category: 'Backend',
    source: 'GraphQL Blog'
  },
  {
    id: '10',
    title: 'Performance Optimization Tips',
    summary: '10 cách tối ưu hiệu suất ứng dụng React Native',
    date: '2024-10-20',
    category: 'Technology',
    source: 'React Native Blog'
  },
];

export default function NewsScreen() {
  const handleNewsPress = (news: NewsItem) => {
    // Có thể mở link hoặc navigate đến detail screen
    console.log('News clicked:', news.title);
  };

  const renderNewsItem = ({ item }: { item: NewsItem }) => (
    <TouchableOpacity
      style={styles.newsCard}
      onPress={() => handleNewsPress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.newsHeader}>
        <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(item.category) }]}>
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>
        <Text style={styles.newsDate}>{formatDate(item.date)}</Text>
      </View>

      <Text style={styles.newsTitle}>{item.title}</Text>
      <Text style={styles.newsSummary} numberOfLines={2}>{item.summary}</Text>

      <View style={styles.newsFooter}>
        <Text style={styles.newsSource}>📰 {item.source}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📰 News Feed</Text>
        <Text style={styles.headerSubtitle}>Latest updates & articles</Text>
      </View>

      <FlatList
        data={newsData}
        renderItem={renderNewsItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    'Technology': '#2196F3',
    'Programming': '#4CAF50',
    'AI & ML': '#9C27B0',
    'Design': '#FF9800',
    'Security': '#f44336',
    'Backend': '#00BCD4',
  };
  return colors[category] || '#757575';
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Hôm nay';
  if (diffDays === 1) return 'Hôm qua';
  if (diffDays < 7) return `${diffDays} ngày trước`;
  return date.toLocaleDateString('vi-VN');
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#FF6B35',
    padding: 20,
    paddingTop: 60,
    paddingBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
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
  listContent: {
    padding: 15,
  },
  newsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  newsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
  },
  newsDate: {
    fontSize: 12,
    color: '#999',
  },
  newsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  newsSummary: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  newsFooter: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 10,
  },
  newsSource: {
    fontSize: 13,
    color: '#FF6B35',
    fontWeight: '500',
  },
});

import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

type Item = {
    id: number;
    title: string;
    description: string;
    category: string;
};

const sampleItems: Item[] = [
    {
        id: 1,
        title: 'React Native Cơ Bản',
        description: 'Học về components, state, props và lifecycle trong React Native. Xây dựng ứng dụng di động đầu tiên của bạn.',
        category: 'Lập trình'
    },
    {
        id: 2,
        title: 'Navigation & Routing',
        description: 'Tìm hiểu về React Navigation, Stack Navigator, Tab Navigator và cách truyền params giữa các screen.',
        category: 'Lập trình'
    },
    {
        id: 3,
        title: 'Quản lý State',
        description: 'Sử dụng useState, useEffect, Context API và các state management libraries như Redux, Zustand.',
        category: 'Lập trình'
    },
    {
        id: 4,
        title: 'API & Networking',
        description: 'Gọi API với fetch, axios, xử lý async/await, error handling và caching data.',
        category: 'Backend'
    },
    {
        id: 5,
        title: 'UI/UX Design',
        description: 'Thiết kế giao diện đẹp mắt với StyleSheet, Flexbox, Animated API và các thư viện UI.',
        category: 'Design'
    },
    {
        id: 6,
        title: 'Database Local',
        description: 'Lưu trữ dữ liệu với AsyncStorage, SQLite, Realm và WatermelonDB.',
        category: 'Database'
    },
];

export default function Bai7Screen() {
    const params = useLocalSearchParams();
    const itemId = params.id ? parseInt(params.id as string) : null;

    // Nếu có itemId, hiển thị detail
    if (itemId) {
        const item = sampleItems.find(i => i.id === itemId);

        if (!item) {
            return (
                <View style={styles.container}>
                    <Text style={styles.errorText}>Không tìm thấy item!</Text>
                </View>
            );
        }

        return (
            <ScrollView style={styles.container}>
                <View style={styles.detailHeader}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => router.back()}
                    >
                        <Text style={styles.backButtonText}>← Quay lại</Text>
                    </TouchableOpacity>

                    <View style={styles.categoryBadge}>
                        <Text style={styles.categoryText}>{item.category}</Text>
                    </View>

                    <Text style={styles.detailTitle}>{item.title}</Text>
                    <Text style={styles.detailId}>ID: {item.id}</Text>
                </View>

                <View style={styles.detailContent}>
                    <Text style={styles.sectionTitle}>📝 Mô tả</Text>
                    <Text style={styles.detailDescription}>{item.description}</Text>

                    <Text style={styles.sectionTitle}>ℹ️ Thông tin</Text>
                    <View style={styles.infoBox}>
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Mã số:</Text>
                            <Text style={styles.infoValue}>{item.id}</Text>
                        </View>
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Danh mục:</Text>
                            <Text style={styles.infoValue}>{item.category}</Text>
                        </View>
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Tiêu đề:</Text>
                            <Text style={styles.infoValue}>{item.title}</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
        );
    }

    // Nếu không có itemId, hiển thị danh sách
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>🏠 Home Tab - Bài 7</Text>
                <Text style={styles.headerSubtitle}>App 3 Tab với Navigation</Text>
            </View>

            <ScrollView style={styles.scrollView}>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>✅ Yêu cầu đã hoàn thành:</Text>
                    <Text style={styles.checkItem}>✓ BottomTab gồm: Home, News, Profile</Text>
                    <Text style={styles.checkItem}>✓ Mỗi tab là một Stack riêng</Text>
                    <Text style={styles.checkItem}>✓ Nhấn item → đi tới chi tiết</Text>
                    <Text style={styles.checkItem}>✓ Truyền tham số giữa các màn hình</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>📋 Danh sách Items</Text>
                    <Text style={styles.hint}>Nhấn vào item để xem chi tiết và truyền params</Text>
                </View>

                {sampleItems.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        style={styles.itemCard}
                        onPress={() => router.push(`/exercises/bai7?id=${item.id}`)}
                    >
                        <View style={styles.itemHeader}>
                            <Text style={styles.itemTitle}>{item.title}</Text>
                            <View style={[styles.badge, { backgroundColor: getCategoryColor(item.category) }]}>
                                <Text style={styles.badgeText}>{item.category}</Text>
                            </View>
                        </View>
                        <Text style={styles.itemDescription} numberOfLines={2}>
                            {item.description}
                        </Text>
                        <Text style={styles.itemArrow}>Xem chi tiết →</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
}

function getCategoryColor(category: string): string {
    const colors: Record<string, string> = {
        'Lập trình': '#4CAF50',
        'Backend': '#2196F3',
        'Design': '#FF9800',
        'Database': '#9C27B0',
    };
    return colors[category] || '#757575';
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        backgroundColor: '#4CAF50',
        padding: 20,
        paddingTop: 60,
        paddingBottom: 20,
    },
    headerTitle: {
        fontSize: 24,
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
        padding: 15,
    },
    section: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 12,
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12,
    },
    checkItem: {
        fontSize: 15,
        color: '#4CAF50',
        marginBottom: 8,
        paddingLeft: 5,
    },
    hint: {
        fontSize: 14,
        color: '#666',
        fontStyle: 'italic',
    },
    itemCard: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    itemHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    itemTitle: {
        fontSize: 17,
        fontWeight: '600',
        color: '#333',
        flex: 1,
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        marginLeft: 8,
    },
    badgeText: {
        fontSize: 12,
        color: '#fff',
        fontWeight: '600',
    },
    itemDescription: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
        marginBottom: 8,
    },
    itemArrow: {
        fontSize: 14,
        color: '#4CAF50',
        fontWeight: '500',
    },
    // Detail styles
    detailHeader: {
        backgroundColor: '#4CAF50',
        padding: 20,
        paddingTop: 60,
        paddingBottom: 30,
    },
    backButton: {
        marginBottom: 20,
    },
    backButtonText: {
        fontSize: 16,
        color: '#fff',
        fontWeight: '600',
    },
    categoryBadge: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        marginBottom: 12,
    },
    categoryText: {
        fontSize: 14,
        color: '#fff',
        fontWeight: '600',
    },
    detailTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 8,
    },
    detailId: {
        fontSize: 14,
        color: '#fff',
        opacity: 0.8,
    },
    detailContent: {
        padding: 20,
    },
    detailDescription: {
        fontSize: 16,
        color: '#333',
        lineHeight: 24,
        marginBottom: 24,
    },
    infoBox: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 1,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    infoLabel: {
        fontSize: 15,
        color: '#666',
    },
    infoValue: {
        fontSize: 15,
        color: '#333',
        fontWeight: '600',
    },
    errorText: {
        fontSize: 18,
        color: '#f44336',
        textAlign: 'center',
        marginTop: 100,
    },
});

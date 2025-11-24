import { useState, useEffect } from 'react';
import { StyleSheet, View, Text, FlatList, TextInput, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';

interface Article {
    id: number;
    title: string;
    body: string;
}

export default function Bai8Screen() {
    const [articles, setArticles] = useState<Article[]>([]);
    const [displayedArticles, setDisplayedArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const ITEMS_PER_PAGE = 10;

    useEffect(() => {
        fetchArticles();
    }, []);

    useEffect(() => {
        filterArticles();
    }, [search, articles, page]);

    const fetchArticles = async () => {
        setLoading(true);
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts');
            const data = await response.json();
            setArticles(data);
            setDisplayedArticles(data.slice(0, ITEMS_PER_PAGE));
        } catch (error) {
            console.error('Error fetching articles:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterArticles = () => {
        let filtered = articles;
        if (search.trim() !== '') {
            filtered = articles.filter(article =>
                article.title.toLowerCase().includes(search.toLowerCase())
            );
        }
        setDisplayedArticles(filtered.slice(0, page * ITEMS_PER_PAGE));
    };

    const handleRefresh = async () => {
        setRefreshing(true);
        setPage(1);
        await fetchArticles();
        setRefreshing(false);
    };

    const handleLoadMore = () => {
        if (displayedArticles.length < articles.length && !loading) {
            setPage(prev => prev + 1);
        }
    };

    const renderArticle = ({ item }: { item: Article }) => (
        <View style={styles.articleCard}>
            <Text style={styles.articleTitle} numberOfLines={2}>
                {item.title}
            </Text>
            <Text style={styles.articleBody} numberOfLines={3}>
                {item.body}
            </Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>📰 Danh Sách Bài Viết</Text>
                <TextInput
                    style={styles.searchInput}
                    placeholder="🔍 Tìm kiếm bài viết..."
                    value={search}
                    onChangeText={setSearch}
                />
            </View>

            {loading && articles.length === 0 ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#FF5722" />
                    <Text style={styles.loadingText}>Đang tải bài viết...</Text>
                </View>
            ) : (
                <FlatList
                    data={displayedArticles}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderArticle}
                    contentContainerStyle={styles.listContent}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
                    }
                    onEndReached={handleLoadMore}
                    onEndReachedThreshold={0.5}
                    ListFooterComponent={
                        displayedArticles.length < articles.length && !search ? (
                            <TouchableOpacity style={styles.loadMoreButton} onPress={handleLoadMore}>
                                <Text style={styles.loadMoreText}>Tải thêm...</Text>
                            </TouchableOpacity>
                        ) : null
                    }
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>Không tìm thấy bài viết</Text>
                    }
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        backgroundColor: '#FF5722',
        padding: 20,
        paddingTop: 60,
        paddingBottom: 20,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 12,
    },
    searchInput: {
        backgroundColor: '#fff',
        height: 45,
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 16,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 12,
        fontSize: 16,
        color: '#666',
    },
    listContent: {
        padding: 15,
    },
    articleCard: {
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
    articleTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
        textTransform: 'capitalize',
    },
    articleBody: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
    loadMoreButton: {
        backgroundColor: '#FF5722',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    loadMoreText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        fontSize: 16,
        color: '#999',
    },
});

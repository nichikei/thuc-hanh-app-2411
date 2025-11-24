import { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Todo {
    id: string;
    text: string;
    completed: boolean;
}

const STORAGE_KEY = '@todos';

export default function Bai4Screen() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [inputText, setInputText] = useState('');
    const [editingId, setEditingId] = useState<string | null>(null);

    // Load khi khởi động
    useEffect(() => {
        loadTodos();
    }, []);

    // Save mỗi khi todos thay đổi
    useEffect(() => {
        if (todos.length > 0) saveTodos();
    }, [todos]);

    const loadTodos = async () => {
        try {
            const data = await AsyncStorage.getItem(STORAGE_KEY);
            if (data) setTodos(JSON.parse(data));
        } catch (error) {
            console.log('Load error:', error);
        }
    };

    const saveTodos = async () => {
        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
        } catch (error) {
            console.log('Save error:', error);
        }
    };

    const handleSubmit = () => {
        if (inputText.trim() === '') return;

        if (editingId) {
            // Sửa công việc
            setTodos(todos.map(todo =>
                todo.id === editingId ? { ...todo, text: inputText.trim() } : todo
            ));
            setEditingId(null);
        } else {
            // Thêm công việc mới
            const newTodo: Todo = {
                id: Date.now().toString(),
                text: inputText.trim(),
                completed: false,
            };
            setTodos([newTodo, ...todos]);
        }
        setInputText('');
    };

    const toggleTodo = (id: string) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const startEdit = (id: string, text: string) => {
        setEditingId(id);
        setInputText(text);
    };

    const deleteTodo = (id: string) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>✅ To-Do App</Text>
                <Text style={styles.subtitle}>{todos.length} công việc</Text>
            </View>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder={editingId ? "Sửa công việc..." : "Nhập công việc..."}
                    value={inputText}
                    onChangeText={setInputText}
                    onSubmitEditing={handleSubmit}
                />
                <TouchableOpacity
                    style={[styles.addButton, editingId && styles.editButton]}
                    onPress={handleSubmit}
                >
                    <Text style={styles.buttonText}>{editingId ? '💾' : '+'}</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={todos}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.todoItem}>
                        <TouchableOpacity
                            onPress={() => toggleTodo(item.id)}
                            style={styles.todoContent}
                        >
                            <Text style={styles.checkbox}>
                                {item.completed ? '✅' : '⬜'}
                            </Text>
                            <Text style={[
                                styles.todoText,
                                item.completed && styles.completedText
                            ]}>
                                {item.text}
                            </Text>
                        </TouchableOpacity>

                        <View style={styles.actions}>
                            <TouchableOpacity onPress={() => startEdit(item.id, item.text)}>
                                <Text style={styles.actionButton}>✏️</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => deleteTodo(item.id)}>
                                <Text style={styles.actionButton}>🗑️</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>Chưa có công việc nào 📝</Text>
                }
                contentContainerStyle={styles.listContent}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        backgroundColor: '#9C27B0',
        padding: 20,
        paddingTop: 60,
        paddingBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
    },
    subtitle: {
        fontSize: 16,
        color: '#fff',
        opacity: 0.9,
        marginTop: 5,
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 15,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    input: {
        flex: 1,
        height: 50,
        borderColor: '#ddd',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 16,
        marginRight: 10,
    },
    addButton: {
        backgroundColor: '#9C27B0',
        width: 50,
        height: 50,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    editButton: {
        backgroundColor: '#FF9800',
    },
    buttonText: {
        color: '#fff',
        fontSize: 24,
    },
    listContent: {
        padding: 15,
    },
    todoItem: {
        backgroundColor: '#fff',
        padding: 16,
        marginBottom: 10,
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    todoContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    checkbox: {
        fontSize: 24,
        marginRight: 12,
    },
    todoText: {
        fontSize: 16,
        color: '#333',
        flex: 1,
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: '#999',
    },
    actions: {
        flexDirection: 'row',
        gap: 10,
    },
    actionButton: {
        fontSize: 22,
        padding: 5,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
        color: '#999',
    },
});

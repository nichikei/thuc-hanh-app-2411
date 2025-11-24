import { StyleSheet, View, Text, FlatList, TouchableOpacity, Alert } from 'react-native';

// Định nghĩa kiểu dữ liệu cho sinh viên
interface Student {
    id: string;
    name: string;
    age: number;
    class: string;
}

// Tạo danh sách 20 sinh viên
const students: Student[] = [
    { id: '1', name: 'Nguyễn Văn An', age: 20, class: 'CNTT1' },
    { id: '2', name: 'Trần Thị Bình', age: 21, class: 'CNTT2' },
    { id: '3', name: 'Lê Văn Cường', age: 19, class: 'CNTT1' },
    { id: '4', name: 'Phạm Thị Dung', age: 22, class: 'CNTT3' },
    { id: '5', name: 'Hoàng Văn Em', age: 20, class: 'CNTT2' },
    { id: '6', name: 'Vũ Thị Phương', age: 21, class: 'CNTT1' },
    { id: '7', name: 'Đặng Văn Giang', age: 19, class: 'CNTT3' },
    { id: '8', name: 'Bùi Thị Hà', age: 20, class: 'CNTT2' },
    { id: '9', name: 'Ngô Văn Hùng', age: 22, class: 'CNTT1' },
    { id: '10', name: 'Trương Thị Lan', age: 21, class: 'CNTT3' },
    { id: '11', name: 'Phan Văn Minh', age: 20, class: 'CNTT2' },
    { id: '12', name: 'Lý Thị Nga', age: 19, class: 'CNTT1' },
    { id: '13', name: 'Đinh Văn Oanh', age: 21, class: 'CNTT3' },
    { id: '14', name: 'Mai Thị Phượng', age: 20, class: 'CNTT2' },
    { id: '15', name: 'Võ Văn Quang', age: 22, class: 'CNTT1' },
    { id: '16', name: 'Đỗ Thị Rạng', age: 19, class: 'CNTT3' },
    { id: '17', name: 'Dương Văn Sơn', age: 21, class: 'CNTT2' },
    { id: '18', name: 'Hồ Thị Tâm', age: 20, class: 'CNTT1' },
    { id: '19', name: 'Lưu Văn Uy', age: 22, class: 'CNTT3' },
    { id: '20', name: 'Chu Thị Vân', age: 21, class: 'CNTT2' },
];

export default function Bai1Screen() {
    const handleStudentPress = (studentName: string) => {
        Alert.alert('Thông tin sinh viên', `Tên: ${studentName}`);
    };

    const renderStudentItem = ({ item }: { item: Student }) => (
        <TouchableOpacity
            style={styles.studentItem}
            onPress={() => handleStudentPress(item.name)}
            activeOpacity={0.7}
        >
            <View>
                <Text style={styles.studentName}>{item.name}</Text>
                <View style={styles.detailsRow}>
                    <Text style={styles.studentDetail}>Tuổi: {item.age}</Text>
                    <Text style={styles.studentDetail}>Lớp: {item.class}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Danh Sách Sinh Viên</Text>
                <Text style={styles.headerSubtitle}>Tổng số: {students.length} sinh viên</Text>
            </View>

            <FlatList
                data={students}
                renderItem={renderStudentItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f3dfdfff',
    },
    header: {
        backgroundColor: '#759176ff',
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
    studentItem: {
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
    studentName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
    },
    detailsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    studentDetail: {
        fontSize: 14,
        color: '#666',
        backgroundColor: '#f0f0f0',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
});

import { useState } from 'react';
import { StyleSheet, View, Button, Text, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';

const API_KEY = 'bd5e378503939ddaee76f12ad7a97608'; // Free API key for demo

interface WeatherData {
    temp: number;
    humidity: number;
    description: string;
    city: string;
}

export default function Bai6Screen() {
    const [city, setCity] = useState('');
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const fetchWeather = async () => {
        if (city.trim() === '') {
            setError('Vui lòng nhập tên thành phố!');
            return;
        }

        setLoading(true);
        setError('');
        setWeather(null);

        try {
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=vi`
            );
            const data = await response.json();

            if (response.ok) {
                setWeather({
                    temp: Math.round(data.main.temp),
                    humidity: data.main.humidity,
                    description: data.weather[0].description,
                    city: data.name,
                });
            } else {
                setError('Không tìm thấy thành phố!');
            }
        } catch (err) {
            setError('Lỗi kết nối. Vui lòng thử lại!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>🌤️ Thời Tiết</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Nhập tên thành phố (VD: Hanoi)"
                    value={city}
                    onChangeText={setCity}
                />

                <TouchableOpacity style={styles.button} onPress={fetchWeather}>
                    <Text style={styles.buttonText}>Xem Thời Tiết</Text>
                </TouchableOpacity>



                {loading && (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#2196F3" />
                        <Text style={styles.loadingText}>Đang tải...</Text>
                    </View>
                )}

                {error !== '' && (
                    <View style={styles.errorContainer}>
                        <Text style={styles.errorText}>❌ {error}</Text>
                    </View>
                )}

                {weather && !loading && (
                    <View style={styles.weatherContainer}>
                        <Text style={styles.cityName}>{weather.city}</Text>
                        <Text style={styles.temp}>{weather.temp}°C</Text>
                        <Text style={styles.description}>{weather.description}</Text>
                        <View style={styles.humidityContainer}>
                            <Text style={styles.humidity}>💧 Độ ẩm: {weather.humidity}%</Text>
                        </View>
                    </View>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        justifyContent: 'center',
        padding: 20,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 24,
        color: '#333',
    },
    input: {
        height: 50,
        borderColor: '#ddd',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 16,
        marginBottom: 16,
    },
    button: {
        backgroundColor: '#2196F3',
        height: 50,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    loadingContainer: {
        marginTop: 32,
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 12,
        fontSize: 16,
        color: '#666',
    },
    errorContainer: {
        marginTop: 20,
        padding: 16,
        backgroundColor: '#ffebee',
        borderRadius: 8,
    },
    errorText: {
        color: '#c62828',
        fontSize: 16,
        textAlign: 'center',
    },
    weatherContainer: {
        marginTop: 32,
        alignItems: 'center',
    },
    cityName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 16,
    },
    temp: {
        fontSize: 64,
        fontWeight: 'bold',
        color: '#FF5722',
        marginBottom: 8,
    },
    description: {
        fontSize: 20,
        color: '#666',
        textTransform: 'capitalize',
        marginBottom: 16,
        marginTop: 16,
    },
    humidityContainer: {
        backgroundColor: '#e3f2fd',
        padding: 12,
        borderRadius: 8,
    },
    humidity: {
        fontSize: 16,
        color: '#1976d2',
    },
    forgetPassword: {
        marginTop: 12,
        textAlign: 'right',
        color: '#2196F3',
    },
    forgetPWText: {
        marginTop: 20,
        alignSelf: 'flex-start',
        fontSize: 14,
        color: '#2196F3',
        fontWeight: 'bold',
        marginBottom: 12,
    },
});

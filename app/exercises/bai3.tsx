import { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Vibration } from 'react-native';

export default function Bai3Screen() {
    const [inputSeconds, setInputSeconds] = useState('');
    const [timeLeft, setTimeLeft] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [isCompleted, setIsCompleted] = useState(false);

    useEffect(() => {
        let interval: ReturnType<typeof setInterval>;

        if (isRunning && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0 && isRunning) {
            setIsRunning(false);
            setIsCompleted(true);
            Vibration.vibrate(1000); // Rung 1 giây
        }

        return () => clearInterval(interval);
    }, [isRunning, timeLeft]);

    const handleStart = () => {
        const seconds = parseInt(inputSeconds);
        if (isNaN(seconds) || seconds <= 0) {
            alert('Vui lòng nhập số giây hợp lệ!');
            return;
        }
        setTimeLeft(seconds);
        setIsRunning(true);
        setIsCompleted(false);
    };

    const handleReset = () => {
        setIsRunning(false);
        setTimeLeft(0);
        setInputSeconds('');
        setIsCompleted(false);
    };

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>⏱️ Đồng Hồ Đếm Ngược</Text>

                {!isRunning && timeLeft === 0 && !isCompleted ? (
                    <>
                        <TextInput
                            style={styles.input}
                            placeholder="Nhập số giây"
                            keyboardType="numeric"
                            value={inputSeconds}
                            onChangeText={setInputSeconds}
                        />
                        <TouchableOpacity style={styles.startButton} onPress={handleStart}>
                            <Text style={styles.buttonText}>Start</Text>
                        </TouchableOpacity>
                    </>
                ) : (
                    <>
                        <View style={styles.timerDisplay}>
                            <Text style={styles.timerText}>
                                {isCompleted ? "Time's up! 🎉" : timeLeft}
                            </Text>
                        </View>
                        <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
                            <Text style={styles.buttonText}>Reset</Text>
                        </TouchableOpacity>
                    </>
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
        padding: 32,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 32,
        color: '#333',
    },
    input: {
        width: '100%',
        height: 60,
        borderColor: '#ddd',
        borderWidth: 2,
        borderRadius: 12,
        paddingHorizontal: 20,
        fontSize: 20,
        marginBottom: 20,
        textAlign: 'center',
        backgroundColor: '#f9f9f9',
    },
    timerDisplay: {
        marginVertical: 40,
    },
    timerText: {
        fontSize: 72,
        fontWeight: 'bold',
        color: '#FF5722',
    },
    startButton: {
        backgroundColor: '#4CAF50',
        paddingVertical: 16,
        paddingHorizontal: 48,
        borderRadius: 12,
        width: '100%',
        alignItems: 'center',
    },
    resetButton: {
        backgroundColor: '#2196F3',
        paddingVertical: 16,
        paddingHorizontal: 48,
        borderRadius: 12,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
});

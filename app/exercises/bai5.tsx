import { useState, useRef } from 'react';
import {
    StyleSheet,
    View,
    Image,
    FlatList,
    TouchableOpacity,
    Modal,
    Dimensions,
    PanResponder,
    Animated
} from 'react-native';

const { width } = Dimensions.get('window');
const imageSize = (width - 50) / 3;
const SWIPE_THRESHOLD = 50;

const images = [
    'https://picsum.photos/400/400?random=1',
    'https://picsum.photos/400/400?random=2',
    'https://picsum.photos/400/400?random=3',
    'https://picsum.photos/400/400?random=4',
    'https://picsum.photos/400/400?random=5',
    'https://picsum.photos/400/400?random=6',
    'https://picsum.photos/400/400?random=7',
    'https://picsum.photos/400/400?random=8',
    'https://picsum.photos/400/400?random=9',
    'https://picsum.photos/400/400?random=10',
    'https://picsum.photos/400/400?random=11',
    'https://picsum.photos/400/400?random=12',
];

export default function Bai5Screen() {
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const pan = useRef(new Animated.ValueXY()).current;

    const openImage = (index: number) => {
        setSelectedIndex(index);
        setModalVisible(true);
    };

    const nextImage = () => {
        setSelectedIndex((prev) => (prev + 1) % images.length);
    };

    const previousImage = () => {
        setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    // PanResponder để xử lý gesture swipe
    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            onPanResponderMove: Animated.event(
                [null, { dx: pan.x }],
                { useNativeDriver: false }
            ),
            onPanResponderRelease: (_, gesture) => {
                // Swipe sang trái (next)
                if (gesture.dx < -SWIPE_THRESHOLD) {
                    nextImage();
                }
                // Swipe sang phải (previous)
                else if (gesture.dx > SWIPE_THRESHOLD) {
                    previousImage();
                }

                // Reset position
                Animated.spring(pan, {
                    toValue: { x: 0, y: 0 },
                    useNativeDriver: false,
                }).start();
            },
        })
    ).current;

    return (
        <View style={styles.container}>
            <FlatList
                data={images}
                keyExtractor={(item, index) => index.toString()}
                numColumns={3}
                contentContainerStyle={styles.grid}
                renderItem={({ item, index }) => (
                    <TouchableOpacity onPress={() => openImage(index)}>
                        <Image source={{ uri: item }} style={styles.thumbnail} />
                    </TouchableOpacity>
                )}
            />

            <Modal visible={modalVisible} transparent={true} animationType="fade">
                <View style={styles.modalContainer}>
                    <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
                        <View style={styles.closeButtonCircle}>
                            <View style={styles.closeIcon} />
                        </View>
                    </TouchableOpacity>

                    <View
                        style={styles.imageContainer}
                        {...panResponder.panHandlers}
                    >
                        <TouchableOpacity style={styles.navButton} onPress={previousImage}>
                            <View style={styles.arrowLeft} />
                        </TouchableOpacity>

                        <Animated.View
                            style={{
                                transform: [{ translateX: pan.x }],
                            }}
                        >
                            <Image
                                source={{ uri: images[selectedIndex] }}
                                style={styles.fullImage}
                                resizeMode="contain"
                            />
                        </Animated.View>

                        <TouchableOpacity style={styles.navButton} onPress={nextImage}>
                            <View style={styles.arrowRight} />
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    grid: {
        padding: 5,
    },
    thumbnail: {
        width: imageSize,
        height: imageSize,
        margin: 5,
        borderRadius: 8,
    },
    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.95)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeButton: {
        position: 'absolute',
        top: 50,
        right: 20,
        zIndex: 1,
    },
    closeButtonCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeIcon: {
        width: 20,
        height: 3,
        backgroundColor: '#fff',
        transform: [{ rotate: '45deg' }],
        position: 'absolute',
    },
    imageContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
    },
    fullImage: {
        width: width * 0.8,
        height: width * 0.8,
    },
    navButton: {
        padding: 20,
    },
    arrowLeft: {
        width: 0,
        height: 0,
        borderTopWidth: 15,
        borderBottomWidth: 15,
        borderRightWidth: 20,
        borderTopColor: 'transparent',
        borderBottomColor: 'transparent',
        borderRightColor: '#fff',
    },
    arrowRight: {
        width: 0,
        height: 0,
        borderTopWidth: 15,
        borderBottomWidth: 15,
        borderLeftWidth: 20,
        borderTopColor: 'transparent',
        borderBottomColor: 'transparent',
        borderLeftColor: '#fff',
    },
});

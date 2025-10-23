import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Video from 'react-native-video';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
    VideoPlayerScreen: { url: string; title?: string };
    // ...other screens
};

type Props = NativeStackScreenProps<RootStackParamList, 'VideoPlayerScreen'>;

export default function VideoPlayerScreen({ route }: Props) {
    const { url, title } = route.params || { url: null, title: 'Video' };

    if (!url) {
        return (
            <View style={styles.center}>
                <Text>No video URL provided</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            <Video
                source={{ uri: url }}
                style={styles.video}
                controls={true}
                resizeMode="contain"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#000' },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    title: { color: '#fff', padding: 12, fontSize: 16 },
    video: { flex: 1, backgroundColor: '#000' },
});

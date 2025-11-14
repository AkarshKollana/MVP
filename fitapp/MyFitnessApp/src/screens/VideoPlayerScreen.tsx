import React, { useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import Video from 'react-native-video';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
    VideoPlayerScreen: { url: string; title?: string };
    VideoList: { userType: string };
};

type Props = NativeStackScreenProps<RootStackParamList, 'VideoPlayerScreen'>;

export default function VideoPlayerScreen({ route, navigation }: Props) {
    const { url, title } = route.params;
    const [loading, setLoading] = useState(true);

    if (!url) {
        return (
            <View style={styles.center}>
                <Text style={{ color: "#fff" }}>No video URL provided</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>

            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.backButton}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.title}>{title || "Video"}</Text>
            </View>

            {/* VIDEO PLAYER */}
            <View style={styles.videoContainer}>
                {loading && (
                    <ActivityIndicator size="large" color="#fff" style={styles.loader} />
                )}

                <Video
                    source={{ uri: url }}
                    style={styles.video}
                    controls={true}
                    resizeMode="contain"
                    onLoad={() => setLoading(false)}
                    onError={(e) => console.log("Video error:", e)}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#000' },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        backgroundColor: '#111',
    },

    backButton: {
        color: '#1e90ff',
        fontSize: 18,
        marginRight: 20,
    },

    title: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },

    videoContainer: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#000',
    },

    video: {
        flex: 1,
        backgroundColor: '#000',
    },

    loader: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        marginLeft: -15,
        marginTop: -15,
    },

    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#000'
    }
});

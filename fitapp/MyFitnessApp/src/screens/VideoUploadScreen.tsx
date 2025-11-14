import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
    Login: undefined;
    VideoList: { userType: string };
    VideoUpload: { userType: string };
};

type Props = NativeStackScreenProps<RootStackParamList, 'VideoUpload'>;

export default function VideoUploadScreen({ navigation, route }: Props) {
    const { userType } = route.params;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Video Upload</Text>
            <Text style={styles.subtitle}>Logged in as: {userType}</Text>

            {/* Placeholder - real upload UI will come later */}
            <Text style={styles.info}>Upload feature coming soon...</Text>

            <View style={styles.buttonContainer}>
                <Button
                    title="Back to Dashboard"
                    onPress={() => navigation.navigate('VideoList', { userType })}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 10
    },
    subtitle: {
        fontSize: 16,
        marginBottom: 30,
        color: "#666"
    },
    info: {
        fontSize: 16,
        marginBottom: 40,
        color: "#333",
        textAlign: "center"
    },
    buttonContainer: {
        width: "100%",
        marginTop: 20
    }
});

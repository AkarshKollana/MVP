import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
    Login: undefined;
    VideoList: { userType: string };
    VideoPlayerScreen: { url: string; title?: string };
    VideoUpload: { userType: string };
    Nutrition: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'VideoList'>;

export default function VideoListScreen({ navigation, route }: Props) {
    const { userType } = route.params;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Dashboard</Text>
            <Text style={styles.subtitle}>Logged in as: {userType}</Text>

            {/* MAIN BUTTONS */}
            <View style={styles.buttonContainer}>
                <Button
                    title="Exercises"
                    onPress={() =>
                        navigation.navigate("VideoPlayerScreen", {
                            url: "https://www.w3schools.com/html/mov_bbb.mp4", // temporary placeholder
                            title: "Sample Exercise"
                        })
                    }
                />
            </View>

            <View style={styles.buttonContainer}>
                <Button
                    title="Nutrition"
                    onPress={() => navigation.navigate("Nutrition")}
                />
            </View>

            {/* COACH-ONLY BUTTON */}
            {userType === "coach" && (
                <View style={styles.buttonContainer}>
                    <Button
                        title="Upload Exercise"
                        onPress={() => navigation.navigate("VideoUpload", { userType })}
                    />
                </View>
            )}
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
        marginBottom: 20
    },
    subtitle: {
        fontSize: 16,
        marginBottom: 30,
        color: "#666"
    },
    buttonContainer: {
        width: "100%",
        marginVertical: 8
    }
});

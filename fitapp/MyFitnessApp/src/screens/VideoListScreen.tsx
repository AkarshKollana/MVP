import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
    VideoList: undefined;
    // add other screens here if needed
};

type Props = NativeStackScreenProps<RootStackParamList, 'VideoList'>;

export default function VideoListScreen({ navigation }: Props) {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Video List Screen</Text>
            <Button title="Continue" onPress={() => navigation.navigate('VideoList')} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    text: { fontSize: 24, fontWeight: 'bold' },
});

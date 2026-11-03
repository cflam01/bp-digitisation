import { useRef } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

import { styles } from '../styles/styles';

// Reusable back button component
export default function BackButton({onPress}) {
    const goingBack = useRef(false);

    const handleBack = () => {
        if (goingBack.current) return; // Already going back

        goingBack.current = true;

        // If there's a custom function to call, e.g. an alert popup
        if (onPress) {
            onPress();
            goingBack.current = false; // Reset goingBack status so it can be re-triggered
            return;
        }

        if (router.canGoBack()) {
            router.back();
        } else {
            // If can't go back, just return to home screen
            router.dismissAll();
            router.replace("/");
        }
    };

    return (
        <TouchableOpacity
            onPress={handleBack}
            style={{marginBottom: 20, alignSelf: "flex-start"}}
        >
            <Text style={[styles.textAsButton, {fontSize: 18}]}>
                {"◀ Back"}
            </Text>
        </TouchableOpacity>
    );
}

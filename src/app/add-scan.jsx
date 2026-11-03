import { useState } from 'react';
import { Button, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';

import BackButton from '../components/BackButton';
import { colours, styles } from '../styles/styles';

// Screen for adding a new boarding pass via barcode scanning
export default function AddScan() {
    const [permission, requestPermission] = useCameraPermissions();
    const [torch, setTorch] = useState(false); // Camera torchlight is off by default

    // If permission is null, return an empty container to prevent rendering errors
    if (!permission) {
        return <View />;
    }

    // The user has not granted camera access
    if (!permission.granted) {
        return (
            <View style={styles.screen}>
                <BackButton />

                <Text style={styles.textCentreWarn}>
                    Camera permission required
                </Text>

                <Button
                    title="Grant Permission"
                    onPress={requestPermission}
                    color={colours.buttonEdit}
                />
            </View>
        );
    }

    return (
        <View style={styles.screen}>
            <BackButton />

            <Text style={styles.textCentre}>
                Scan the barcode on your boarding pass
            </Text>

            <CameraView
                style={{flex: 1, marginBottom: 20}}
                onBarcodeScanned={
                    (result) => {
                        console.log(result);
                        router.replace({
                            pathname: "/customise",
                            params: {barcodeData: result.data}
                        });
                    }
                }
                enableTorch={torch}
            />

            {/* Let the user toggle the camera torchlight */}
            <Button
                title="Toggle Light"
                onPress={() => setTorch(torch === false ? true : false)}
                color={colours.buttonEdit}
            />
        </View>
    );
}

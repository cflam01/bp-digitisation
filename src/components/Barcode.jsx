import { useEffect, useState } from 'react';
import { ActivityIndicator, Dimensions, Image, PixelRatio, Text, View } from 'react-native';
import bwipjs from '@bwip-js/react-native';

// Generates a barcode image (QR Code, PDF417, Aztec, or Code 128)
export default function Barcode({value, type="qrcode"}) {
    const [source, setSource] = useState(null); // Stores the generated barcode image
    const [error, setError] = useState(false); // Indicates whether generation failed

    useEffect(() => {
        let mounted = true;

        // Don't generate barcode if no data
        if (!value) {
            setSource(null);
            return;
        }

        setError(false);

        // Generate barcode image using bwip-js
        bwipjs.toDataURL({
            bcid: type, // Selected in the pass customisation screen
            text: value,
            scale: PixelRatio.get(), // Scaling factor for high-DPI devices
            includetext: false
        }).then(result => {
            if (mounted) { // Only update state if the component is still mounted
                setSource(result);
            }
        }).catch(err => {
            console.log(err);

            if (mounted) {
                setError(true);
            }
        });

        // Prevent state updates after the component has unmounted
        return () => {
            mounted = false;
        };
    }, [value, type]);

    // No barcode data given
    if (!value) {
        return (
            <Text style={{marginBottom: 10, textAlign: "center", color: "red"}}>
                No barcode data
            </Text>
        );
    }

    // Barcode generation failed
    if (error) {
        return (
            <Text style={{marginBottom: 10, textAlign: "center", color: "red"}}>
                Unable to generate barcode (barcode data too long?)
            </Text>
        );
    }

    // Show a loading indicator while the barcode is being generated
    if (!source) {
        return (
            <View style={{alignItems: "center", justifyContent: "center"}}>
                <ActivityIndicator size="large" />
                <Text style={{fontSize: 16, marginTop: 10}}>Loading barcode...</Text>
            </View>
        );
    }

    // For scaling the barcode to fit the available screen width,
    // while preserving its original aspect ratio
    const aspectRatio = source.width / source.height;
    const width = Math.min(Dimensions.get("window").width - 40, source.width);
    const height = width / aspectRatio;

    return (
        <View style={{alignItems: "center", justifyContent: "center", marginVertical: 20}}>
            <Image
                source={{uri: source.uri}}
                style={{width: width, height: height}}
                resizeMode="contain"
            />
        </View>
    );
}

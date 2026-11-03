import { useState } from 'react';
import { Button, ScrollView, Text, TextInput } from 'react-native';
import { router } from 'expo-router';

import BackButton from '../components/BackButton';
import { colours, styles } from '../styles/styles';

// Screen for adding a new boarding pass via manual data entry
export default function AddManual() {
    const [barcode, setBarcode] = useState("");

    return (
        <ScrollView
            style={styles.scrollView}
            contentContainerStyle={{padding: 20}}
        >
            <BackButton />

            <Text style={styles.textCentre}>
                Enter the barcode on your boarding pass
            </Text>

            <TextInput
                value={barcode}
                onChangeText={setBarcode}
                placeholder="Barcode Data"
                style={styles.userInput}
                multiline
            />

            <Button
                title="Continue"
                color={colours.buttonEdit}
                onPress={() => router.push({
                    pathname: "/customise",
                    params: {barcodeData: barcode}
                })}
            />
        </ScrollView>
    );
}

import { useState } from 'react';
import { Button, ScrollView, Text, TextInput } from 'react-native';
import { router } from 'expo-router';

import BackButton from '../components/BackButton';

// Screen for adding a new boarding pass via manual data entry
export default function AddManual() {
    const [barcode, setBarcode] = useState("");

    return (
        <ScrollView
            style={{backgroundColor: "white", marginTop: 16}}
            contentContainerStyle={{padding: 20}}
        >
            <BackButton />

            <Text style={{textAlign: "center", marginBottom: 10}}>
                Enter the barcode on your boarding pass
            </Text>

            <TextInput
                value={barcode}
                onChangeText={setBarcode}
                placeholder="Barcode Data"
                style={{borderWidth: 1, padding: 12}}
                multiline
            />

            <Button
                title="Continue"
                onPress={() => router.push({
                    pathname: "/customise",
                    params: {barcodeData: barcode}
                })}
                color="#24A0ED"
            />
        </ScrollView>
    );
}

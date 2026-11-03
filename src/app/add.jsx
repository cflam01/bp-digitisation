import { Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';

import BackButton from '../components/BackButton';

// Screen for selecting between scanning and entering a barcode
export default function AddPass() {
    return (
        <View style={{flex: 1, padding: 20, backgroundColor: "white", marginTop: 16}}>
            <BackButton />

            <Text style={{textAlign: "center", marginBottom: 10}}>
                Add a new boarding pass
            </Text>

            {/* 'Scan Barcode' button; takes you to /add-scan */}
            <TouchableOpacity
                onPress={() => router.push("/add-scan")}
                style={{
                    backgroundColor: "#24A0ED",
                    padding: 16,
                    borderRadius: 10,
                    marginBottom: 18,
                    alignItems: "center"
                }}
            >
                <Text style={{color: "white", fontWeight: "600"}}>
                    Scan Barcode
                </Text>
            </TouchableOpacity>

            {/* 'Enter Barcode' button; takes you to /add-manual */}
            <TouchableOpacity
                onPress={() => router.push("/add-manual")}
                style={{
                    backgroundColor: "#24A0ED",
                    padding: 16,
                    borderRadius: 10,
                    alignItems: "center"
                }}
            >
                <Text style={{color: "white", fontWeight: "600"}}>
                    Enter Barcode
                </Text>
            </TouchableOpacity>
        </View>
    );
}

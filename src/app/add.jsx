import { Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';

import BackButton from '../components/BackButton';
import { styles } from '../styles/styles';

// Screen for selecting between scanning and entering a barcode
export default function AddPass() {
    return (
        <View style={styles.screen}>
            <BackButton />

            <Text style={styles.textCentre}>Add a new boarding pass</Text>

            {/* 'Scan Barcode' button; takes you to /add-scan */}
            <TouchableOpacity
                onPress={() => router.push("/add-scan")}
                style={styles.button1}
            >
                <Text style={styles.textOnButton}>Scan Barcode</Text>
            </TouchableOpacity>

            {/* 'Enter Barcode' button; takes you to /add-manual */}
            <TouchableOpacity
                onPress={() => router.push("/add-manual")}
                style={styles.button2}
            >
                <Text style={styles.textOnButton}>Enter Barcode</Text>
            </TouchableOpacity>
        </View>
    );
}

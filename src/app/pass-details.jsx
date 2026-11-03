import { useEffect, useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

import BackButton from '../components/BackButton';
import Barcode from '../components/Barcode';
import { deletePass, getPasses } from '../utils/passStorage';

// A more detailed pass card screen with barcode
export default function PassDetails() {
    const {id} = useLocalSearchParams();
    const [pass, setPass] = useState(null);

    useEffect(() => {
        // Load all saved passes from local storage
        async function loadPass() {
            const passes = await getPasses();

            const p = passes.find(
                pass => pass.id === id
            );

            setPass(p ?? null);
        }

        loadPass();
    }, [id]);

    // For each boarding pass field
    function Field({label, value}) {
        return (
            <View>
                <Text style={{fontWeight: "bold", fontSize: 20, marginBottom: 5}}>
                    {label}:
                </Text>

                <Text style={{fontSize: 18, marginBottom: 12}}>
                    {value || "---"}
                </Text>
            </View>
        );
    }

    // Handle pass deletion
    const handleDelete = async (id) => {
        const updated = await deletePass(id);
        router.replace("/"); // Return to home screen
    };

    return (
        <ScrollView
            style={{backgroundColor: "white", marginTop: 16}}
            contentContainerStyle={{padding: 20}}
        >
            <BackButton />

            <Text style={{fontWeight: "bold", fontSize: 30, marginBottom: 20}}>
                {pass?.airlineFull || "Unknown Airline"}
            </Text>

            <Field
                label="Flight"
                value={`${pass?.airline2Letter || ""} ${pass?.flightNo || ""}`.trim()}
            />

            <Field
                label="Route"
                value={`${pass?.from || "---"} ✈ ${pass?.to || "---"}`.trim()}
            />

            <Field
                label="Passenger"
                value={pass?.passenger}
            />

            <Field
                label="Date & Time"
                value={pass?.date}
            />

            <Field
                label="Seat (Cabin Class)"
                value={`${pass?.seat || "---"} (${pass?.cabin || "---"})`.trim()}
            />

            <Field
                label="Gate"
                value={pass?.gate}
            />

            <Barcode
                value={pass?.barcodeData}
                type={pass?.barcodeType}
            />

            {/* Check for any extra fields */}
            {pass?.extraFields?.filter(field => {
                const value = field.value?.trim?.() ?? field.value;
                return value !== undefined && value !== null && value !== "";
            }).map((field, index) => (
                <Field
                    key={index} // Required by React for the elements returned from .map()
                    label={field.label}
                    value={field.value}
                />
            ))}

            {/* 'Edit Pass' button */}
            <TouchableOpacity
                onPress={() => router.push({
                    pathname: "/customise",
                    params: {id: pass.id}
                })}
                style={{
                    backgroundColor: "#24A0ED",
                    padding: 16,
                    borderRadius: 10,
                    alignItems: "center",
                    marginTop: 20
                }}
            >
                <Text style={{color: "white", fontWeight: "600"}}>
                    Edit Pass
                </Text>
            </TouchableOpacity>

            {/* 'Delete Pass' button */}
            <TouchableOpacity
                onPress={() => {Alert.alert(
                    "Delete Pass",
                    "Are you sure you want to delete this boarding pass?",
                    [
                        {
                            text: "Cancel",
                            style: "cancel"
                        },
                        {
                            text: "Delete",
                            style: "destructive",
                            onPress: () => handleDelete(pass.id)
                        }
                    ]
                );}}
                style={{
                    backgroundColor: "red",
                    padding: 16,
                    borderRadius: 10,
                    alignItems: "center",
                    marginTop: 20
                }}
            >
                <Text style={{color: "white", fontWeight: "600"}}>
                    Delete Pass
                </Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

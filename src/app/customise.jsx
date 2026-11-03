// TODO: Add functionality for creating and removing custom fields

import { useEffect, useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import BackButton from '../components/BackButton';
import { createPass, getPasses, savePasses } from '../utils/passStorage';
import { parseBCBP } from '../utils/parseBCBP';

// The pass card creation/editing screen
export default function Customise() {
    const {id, barcodeData} = useLocalSearchParams();

    // Form state for all editable boarding pass fields
    const [airline2Letter, setAirline2Letter] = useState('');
    const [airlineFull, setAirlineFull] = useState('');
    const [flightNo, setFlightNo] = useState('');
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const [passenger, setPassenger] = useState('');
    const [pnr, setPNR] = useState('');
    const [date, setDate] = useState('');
    const [cabin, setCabin] = useState('');
    const [seat, setSeat] = useState('');
    const [gate, setGate] = useState('');
    const [barcodeType, setBarcodeType] = useState('qrcode');
    const [notes, setNotes] = useState('');
    const [editableBarcodeData, setEditableBarcodeData] = useState('');

    // Load an existing pass local storage
    const loadPass = async () => {
        const passes = await getPasses();

        const pass = passes.find(
            pass => pass.id === id
        );

        if (!pass) return;

        setAirline2Letter(pass.airline2Letter || '');
        setAirlineFull(pass.airlineFull || '');
        setFlightNo(pass.flightNo || '');
        setFrom(pass.from || '');
        setTo(pass.to || '');
        setPassenger(pass.passenger || '');
        setPNR(pass.pnr || '');
        setDate(pass.date || '');
        setCabin(pass.cabin || '');
        setSeat(pass.seat || '');
        setGate(pass.gate || '');
        setEditableBarcodeData(pass.barcodeData || '');
        setBarcodeType(pass.barcodeType || 'qrcode');

        // Restore any saved notes stored as an extra field
        const note = pass.extraFields?.find(
            field => field.label === 'Notes'
        );

        if (note) setNotes(note.value);
    }

    /*
    Initialise the screen:

    If editing an existing pass, load its saved information;
    otherwise, if a barcode was scanned, attempt to decode it
    and pre-fill the form with any recognised fields

    If the barcode doesn't appear to be an IATA BCBP barcode, or
    the parser fails for whatever reason, the parser simply returns
    empty fields and the user can manually fill in the fields

    loadPass() is async, but the callback passed to useEffect()
    cannot itself be async
    */
    useEffect(() => {
        async function init() {
            if (id) {
                await loadPass();
                return;
            }

            if (!barcodeData) return;

            try {
                // Parse the scanned barcode
                const parsed = parseBCBP(barcodeData);

                setAirline2Letter(parsed.airline2Letter || '');
                setAirlineFull(parsed.airlineFull || '');
                setFlightNo(parsed.flightNo || '');
                setFrom(parsed.from || '');
                setTo(parsed.to || '');
                setPassenger(parsed.passenger || '');
                setPNR(parsed.pnr || '');
                setDate(parsed.date || '');
                setCabin(parsed.cabin || '');
                setSeat(parsed.seat || '');
            } catch (error) {
                console.log(error);
            }

            setEditableBarcodeData(barcodeData);
        }

        init();
    }, [id, barcodeData]);

    // Save the pass and return to home screen; existing passes
    // are updated in-place, while new passes are assigned a UUID
    const save = async () => {
        try {
            const passes = await getPasses();

            // If UUID exists, get pass index and update the pass
            if (id) {
                const index = passes.findIndex(
                    p => p.id === id
                );

                if (index >= 0) {
                    passes[index] = {
                        ...passes[index],
                        airline2Letter,
                        airlineFull,
                        flightNo,
                        from,
                        to,
                        passenger,
                        pnr,
                        date,
                        cabin,
                        seat,
                        gate,
                        barcodeData: editableBarcodeData,
                        barcodeType,
                        extraFields: [{label: 'Notes', value: notes}]
                    };
                }
            // No UUID; create a new pass
            } else {
                const pass = createPass();

                pass.airline2Letter = airline2Letter;
                pass.airlineFull = airlineFull;
                pass.flightNo = flightNo;
                pass.from = from;
                pass.to = to;
                pass.passenger = passenger;
                pass.pnr = pnr;
                pass.date = date;
                pass.cabin = cabin;
                pass.seat = seat;
                pass.gate = gate;
                pass.barcodeData = editableBarcodeData || '';
                pass.barcodeType = barcodeType;
                pass.extraFields = [{label: 'Notes', value: notes}];

                passes.push(pass);
            }

            await savePasses(passes);

            // Clear navigation stack and return to home screen after saving
            router.dismissAll();
            router.replace('/');
        } catch (error) {
            console.log(error);
            Alert.alert('Error', 'Unable to save pass');
        }
    };

    // Show an alert when attempting to go back without saving
    const confirmBack = () => {
        Alert.alert(
            'Discard changes?',
            'Any unsaved changes will be lost.',
            [
                {
                    text: 'Cancel',
                    style: 'cancel'
                },
                {
                    text: 'Discard',
                    style: 'destructive',
                    onPress: () => router.back()
                }
            ]
        );
    };

    return (
        <ScrollView
            style={{backgroundColor: "white", marginTop: 16}}
            contentContainerStyle={{padding: 20}}
        >
            <BackButton onPress={confirmBack} />

            {/* If UUID exists, we are editing an existing pass;
            otherwise, we are creating a new one */}
            <Text style={{fontSize: 20, fontWeight: '600', marginBottom: 20}}>
                {id ? 'Edit Pass' : 'Create Pass'}
            </Text>

            <Text style={{marginBottom: 5}}>Airline Code</Text>
            <TextInput
                placeholder="Airline Code"
                value={airline2Letter}
                onChangeText={setAirline2Letter}
                style={{borderWidth: 1, padding: 12, marginBottom: 12}}
            />

            <Text style={{marginBottom: 5}}>Airline Name</Text>
            <TextInput
                placeholder="Airline Name"
                value={airlineFull}
                onChangeText={setAirlineFull}
                style={{borderWidth: 1, padding: 12, marginBottom: 12}}
            />

            <Text style={{marginBottom: 5}}>Flight No.</Text>
            <TextInput
                placeholder="Flight No."
                value={flightNo}
                onChangeText={setFlightNo}
                style={{borderWidth: 1, padding: 12, marginBottom: 12}}
            />

            <Text style={{marginBottom: 5}}>Origin Airport</Text>
            <TextInput
                placeholder="Origin Airport"
                value={from}
                onChangeText={setFrom}
                style={{borderWidth: 1, padding: 12, marginBottom: 12}}
            />

            <Text style={{marginBottom: 5}}>Destination Airport</Text>
            <TextInput
                placeholder="Destination Airport"
                value={to}
                onChangeText={setTo}
                style={{borderWidth: 1, padding: 12, marginBottom: 12}}
            />

            <Text style={{marginBottom: 5}}>Passenger Name</Text>
            <TextInput
                placeholder="Passenger Name"
                value={passenger}
                onChangeText={setPassenger}
                style={{borderWidth: 1, padding: 12, marginBottom: 12}}
            />

            <Text style={{marginBottom: 5}}>Booking Reference</Text>
            <TextInput
                placeholder="Booking Reference"
                value={pnr}
                onChangeText={setPNR}
                style={{borderWidth: 1, padding: 12, marginBottom: 12}}
            />

            <Text style={{marginBottom: 5}}>Date & Time</Text>
            <TextInput
                placeholder="Date & Time"
                value={date}
                onChangeText={setDate}
                style={{borderWidth: 1, padding: 12, marginBottom: 12}}
            />

            <Text style={{marginBottom: 5}}>Cabin Class</Text>
            <TextInput
                placeholder="Cabin Class"
                value={cabin}
                onChangeText={setCabin}
                style={{borderWidth: 1, padding: 12, marginBottom: 12}}
            />

            <Text style={{marginBottom: 5}}>Seat</Text>
            <TextInput
                placeholder="Seat"
                value={seat}
                onChangeText={setSeat}
                style={{borderWidth: 1, padding: 12, marginBottom: 12}}
            />

            <Text style={{marginBottom: 5}}>Gate</Text>
            <TextInput
                placeholder="Gate"
                value={gate}
                onChangeText={setGate}
                style={{borderWidth: 1, padding: 12, marginBottom: 12}}
            />

            <Text style={{marginBottom: 5}}>Barcode Data</Text>
            <TextInput
                placeholder="Barcode Data"
                value={editableBarcodeData}
                onChangeText={setEditableBarcodeData}
                multiline
                style={{borderWidth: 1, padding: 12, marginBottom: 12}}
            />

            {/* Allow the user to choose which barcode format should be generated */}
            <Text style={{marginBottom: 5}}>Barcode Type</Text>
            <View style={{flexDirection: 'row', marginBottom: 20}}>
                {['qrcode', 'pdf417', 'azteccode', 'code128'].map(type => (
                    <TouchableOpacity
                        key={type}
                        onPress={() => setBarcodeType(type)}
                        style={{
                            padding: 10,
                            marginRight: 10,
                            borderWidth: 1,
                            borderRadius: 8,
                            backgroundColor: barcodeType === type ? '#aaaaaa' : 'white'
                        }}
                    >
                        <Text>{type}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={{marginBottom: 5}}>Notes</Text>
            <TextInput
                placeholder="Notes"
                value={notes}
                onChangeText={setNotes}
                multiline
                style={{
                    borderWidth: 1,
                    padding: 12,
                    height: 100,
                    textAlignVertical: 'top',
                    marginBottom: 24
                }}
            />

            <TouchableOpacity
                onPress={save}
                style={{
                    backgroundColor: '#24A0ED',
                    padding: 16,
                    borderRadius: 10,
                    alignItems: 'center',
                    marginBottom: 40
                }}
            >
                <Text style={{color: 'white', fontWeight: '600'}}>
                    Save Pass
                </Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

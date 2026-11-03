import { Alert, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';

import { colours, styles } from '../styles/styles';

// Displays a simplified pass card for a single boarding pass on the home screen
export default function PassCard({pass, editMode, onDelete, onMove, index, numPasses}) {
    return (
        <View style={{flexDirection: 'row', alignItems: 'center', marginBottom: 12}}>
            {/* Move buttons; display on the left when 'edit mode' is on and there is more than 1 pass */}
            {editMode && numPasses > 1 && (
                <View style={{width: 30, alignItems: 'center', justifyContent: 'center', marginRight: 10}}>
                    {/* Up arrow button */}
                    <TouchableOpacity
                        disabled={index === 0} // If 0, pass is already at the top
                        onPress={() => onMove(pass.id, -1)}
                    >
                        {/* Grey out the button if the index is 0 */}
                        <Text style={{
                            fontSize: 22,
                            color: index === 0 ? colours.greyedOut : colours.buttonEdit
                        }}>
                            ▲
                        </Text>
                    </TouchableOpacity>

                    {/* Down arrow button */}
                    <TouchableOpacity
                        disabled={index === numPasses - 1} // If max value, pass is already at the bottom
                        onPress={() => onMove(pass.id, 1)}
                        style={{marginTop: 12}}
                    >
                        {/* Grey out the button if the index is the max value */}
                        <Text style={{
                            fontSize: 22,
                            color: index === numPasses - 1 ? colours.greyedOut : colours.buttonEdit
                        }}>
                            ▼
                        </Text>
                    </TouchableOpacity>
                </View>
            )}

            {/* The actual pass card */}
            <View style={{flex: 1, borderWidth: 1, borderRadius: 12, padding: 16}}>
                {editMode && (
                    <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                        {/* 'Edit' button */}
                        <TouchableOpacity
                            onPress={() => router.push({
                                pathname: '/customise', params: {id: pass.id}
                            })}
                            style={{marginBottom: 10}}
                        >
                            <Text style={styles.textAsButton}>
                                Edit
                            </Text>
                        </TouchableOpacity>

                        {/* 'Delete' button */}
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
                                        onPress: () => onDelete(pass.id)
                                    }
                                ]
                            );}}
                        >
                            <Text style={styles.textAsButtonDestructive}>
                                Delete
                            </Text>
                        </TouchableOpacity>
                    </View>
                )}

                {/* Boarding pass fields go here */}
                <Text style={{fontSize: 20, fontWeight: '600'}}>
                    {pass.airlineFull || 'Airline Name'}
                </Text>

                <Text style={{marginTop: 6}}>
                    {pass.from || '---'} ✈ {pass.to || '---'}
                </Text>

                <Text style={{marginTop: 6}}>
                    {pass.passenger || 'Passenger Name'}
                </Text>

                <Text style={{marginTop: 6}}>
                    {pass.date || 'YYYY-MM-DD'}
                </Text>

                <Text style={{marginTop: 6}}>
                    {pass.airline2Letter || 'Flight'} {pass.flightNo || 'XXXX'} {'(Class: '}{pass.cabin || 'N/A'}{')'}
                </Text>

                <Text style={{marginTop: 6}}>
                    Seat {pass.seat || '---'} | Gate {pass.gate || '---'}
                </Text>

                {/* 'View Pass Details' button */}
                <TouchableOpacity
                    style={{marginTop: 12}}
                    onPress={(e) => {
                        e.stopPropagation();
                        router.push({pathname: '/pass-details', params: {id: pass.id}});
                    }}
                >
                    <Text style={styles.textAsButton}>
                        View Pass Details
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

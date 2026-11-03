import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Text, TouchableOpacity, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';

import PassCard from '../components/PassCard';
import { deletePass, getPasses, movePass } from '../utils/passStorage';
import { colours, styles } from '../styles/styles';

// Home screen
export default function App() {
    const [passes, setPasses] = useState(null);
    const [editMode, setEditMode] = useState(false); // 'Edit mode' is by default not enabled
    const [editText, setEditText] = useState("");

    // Changes the big 'Edit' button to 'Done' if 'edit mode' is on,
    // or to nothing if there are no passes, as there are no passes to edit
    useEffect(() => {
        if (passes === null) return;

        if (passes.length === 0) {
            setEditText("");
        } else {
            setEditText(editMode ? "Done" : "Edit");
        }
    }, [passes, editMode]);

    // Load all saved passes from local storage
    const load = async () => {
        const passes = await getPasses();
        setPasses(passes);
    };

    // Reload the list whenever this screen gains focus
    useFocusEffect(useCallback(() => {load()}, []));

    // Delete a pass when prompted and update local storage
    const handleDelete = async (id) => {
        const updated = await deletePass(id);
        setPasses(updated);
    };

    // Move a pass up or down when prompted and update local storage
    const handleMove = async (id, direction) => {
        const updated = await movePass(id, direction);
        setPasses(updated);
    };

    // If the passes are still loading, show a loading indicator
    if (passes === null) {
        return (
            <View 
                style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: colours.background,
                    marginTop: 16
                }}
            >
                <ActivityIndicator size='large' />
                <Text style={{fontSize: 32, fontWeight: '600', marginTop: 10}}>
                    Loading passes...
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.screen}>
            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <Text style={{fontSize: 32, fontWeight: '600', marginBottom: 10}}>
                    My Passes
                </Text>

                <View style={{flexDirection: 'row', marginTop: 3}}>
                    <TouchableOpacity onPress={() => setEditMode(!editMode)}>
                        <Text style={{marginRight: 20, fontSize: 24}}>
                            {editText}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => router.push('/add')}>
                        <Text style={{fontSize: 24}}>
                            Add
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* If no passes, show a 'Nothing for now...' text */}
            {passes.length === 0 ? (
                <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                    <Text style={{fontSize: 24}}>
                        Nothing for now...
                    </Text>   
                </View>
            ) : (
                <FlatList
                    data={passes}
                    keyExtractor={item => item.id}
                    renderItem={({item, index}) => (
                        <PassCard
                            pass={item}
                            editMode={editMode}
                            onDelete={handleDelete}
                            onMove={handleMove}
                            index={index}
                            numPasses={passes.length}
                        />
                    )}
                />
            )}
        </View>
    );
}

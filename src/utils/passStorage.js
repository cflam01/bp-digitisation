import AsyncStorage from '@react-native-async-storage/async-storage';
import uuid from 'react-native-uuid';

// Key used to store all boarding passes in local device storage
const KEY = 'boarding-passes';

// Boarding pass data model
export const createPass = () => ({
    id: uuid.v4(),
    airline2Letter: '', // Could also be 3 letters
    airlineFull: '',
    flightNo: '',
    from: '',
    to: '',
    passenger: '',
    pnr: '',
    date: '',
    cabin: '',
    seat: '',
    gate: '',
    barcodeData: '',
    barcodeType: '',
    extraFields: [] // If any; may add functionality for custom fields
});

// Retrieve all saved boarding passes from local storage
// AsyncStorage stores strings, so the array is converted to JSON first
export const getPasses = async () => {
    const json = await AsyncStorage.getItem(KEY);

    if (!json) return [];

    try {
        const passes = JSON.parse(json); // Convert to JavaScript array
        return Array.isArray(passes) ? passes : []; // Is it actually an array?
    } catch (error) {
        console.log(error);
        return [];
    }
}

// Save the entire list of boarding passes to local storage
export const savePasses = async (passes) => {
    await AsyncStorage.setItem(KEY, JSON.stringify(passes));
}

// Delete a boarding pass
export const deletePass = async (id) => {
    const passes = await getPasses();

    // Condition for keeping a pass:
    // For each pass in passes, pass.id is not the id we're looking for;
    // if it is, adios (get filtered out)
    const updated = passes.filter(pass => pass.id !== id);
    await savePasses(updated);

    return updated;
}

// Move a pass above or below another one
// direction value is either -1 (move up) or 1 (move down)
export const movePass = async (id, direction) => {
    const passes = await getPasses();

    const index = passes.findIndex(pass => pass.id === id);
    if (index === -1) return passes;

    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= passes.length) return passes;

    // Swap with the pass that has the old index
    [passes[index], passes[newIndex]] = [passes[newIndex], passes[index]];
    await savePasses(passes);

    return passes;
}

import { StyleSheet } from 'react-native';

export const colours = {
    background: "#FFFFFF",
    buttonEdit: "#0F7ABD",
    buttonDestructive: "#FF0000",
    greyedOut: "#AAAAAA"
};

export const styles = StyleSheet.create({
    screen: {
        flex: 1,
        padding: 20,
        backgroundColor: colours.background,
        marginTop: 16
    },

    userInput: {
        borderWidth: 1,
        padding: 12,
        marginBottom: 12
    },

    scrollView: {
        backgroundColor: colours.background,
        marginTop: 16
    },

    textCentre: {
        textAlign: "center",
        marginBottom: 10
    },

    textCentreWarn: {
        textAlign: "center",
        marginBottom: 10,
        color: colours.buttonDestructive
    },

    textOnButton: {
        color: colours.background,
        fontWeight: "600"
    },

    textAsButton: {
        color: colours.buttonEdit,
        fontWeight: "600"
    },

    textAsButtonDestructive: {
        color: colours.buttonDestructive,
        fontWeight: "600"
    },

    button1: {
        backgroundColor: colours.buttonEdit,
        padding: 16,
        borderRadius: 10,
        alignItems: "center"
    },

    button2: {
        backgroundColor: colours.buttonEdit,
        padding: 16,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 15
    },

    buttonDestructive: {
        backgroundColor: colours.buttonDestructive,
        padding: 16,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 15
    }
});

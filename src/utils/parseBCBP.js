/*
The IATA Bar Coded Boarding Pass (BCBP) standard defines a common format for the information
encoded within airline boarding pass barcodes. A BCBP string typically contains the passenger's
name, booking reference (also known as the passenger name record - PNR), origin and destination
airport codes, airline code, flight number, flight date, cabin class, seat number, and other
airline-specific data.

Real-world boarding passes often contain inconsistent spacing and formatting between airlines,
thus requiring some finicky parsing logic. This is where the parseBCBP.js module comes in. This
module decodes boarding pass data that follows the IATA BCBP format, extracting key information
and returning it as a structured JavaScript object. This parsing module is designed to handle
common formatting variations in BCBP such as inconsistent spacing and the occasional absence of
whitespace between the passenger name and PNR. If the scanned barcode doesn't conform to the
BCBP standard, the parser simply returns empty values, allowing the app to fall back to manual
data entry whilst keeping all fields editable by the user.

First iteration of the module was written in Python and converted to JavaScript via CodeConvert:
https://www.codeconvert.ai/python-to-javascript-converter?id=28eeb79d-c1f7-4475-a12e-eeb23a31504a
*/

const airlines = require("airline-codes"); // For getting an airline name from its code
const airports = require("airport-iata-codes"); // For getting an airport name from its code

// Split the first section: passenger name + PNR
const splitPassengerAndPNR = (text) => {
    text = text.trimEnd();
    const parts = text.split(/\s+/);

    // In most cases, the passenger name and PNR are already separated
    if (parts.length >= 2) {
        const passenger = parts.slice(0, -1).join(" ");
        const pnr = parts[parts.length - 1];
        return [passenger, pnr.slice(-6)]; // PNRs are usually 6 characters long
    }

    // In some cases, there could be no whitespace before the PNR
    if (text.length >= 6) return [text.slice(0, -6), text.slice(-6)];

    return [text, ""];
};

// Convert Julian day (day of the year) to a date in the form of a formatted string
// Start from 1st of January, add the Julian day as int and subtract 1
const julianToDate = (julian) => {
    try {
        const year = new Date().getFullYear();
        const date = new Date(year, 0, 1 + parseInt(julian, 10) - 1);
        const mm = String(date.getMonth() + 1).padStart(2, "0");
        const dd = String(date.getDate()).padStart(2, "0");
        return `${year}-${mm}-${dd}`;
    } catch {
        return "";
    }
};

// Convert cabin class code to cabin class name
const cabinClassName = (code) => {
    if (!code) return "";

    const cabinClasses = {
        F: "First",
        A: "First",

        J: "Business",
        C: "Business",

        W: "Premium Economy",

        Y: "Economy",
        B: "Economy",
        H: "Economy",
        K: "Economy",
        M: "Economy",
        L: "Economy",
        V: "Economy",
        S: "Economy",
        N: "Economy",
        Q: "Economy",
        O: "Economy"
    };

    return cabinClasses[code] || code;
};

// Convert airport code to a custom string containing the airport name and the code itself
const airportName = (code) => {
    try {
        const airport = airports(code)[0];
        const airportNameEdited = airport["name"].replace(/ Airport$/, "");
        return airportNameEdited.replace(/ International$/, "") + " (" + airport["iata_code"] + ")";
    } catch {
        return code;
    }
};

// The BCBP parser function
export const parseBCBP = (data) => {
    // If data starts with M followed by any digit,
    // make sure it starts with the passenger name instead
    if (/^M\d/.test(data)) data = data.slice(2);

    const result = {
        passenger: "",
        pnr: "",
        from: "",
        to: "",
        airline2Letter: "",
        airlineFull: "",
        flightNo: "",
        date: "",
        cabin: "",
        seat: ""
    };

    /*
    Find route, which must be followed by a flight number
    Get origin and arrival airport codes (3 letters each)
    Then the 2- or 3-character airline code
    Then the flight number, which can be either 3 or 4 digits long
    */
    let routeRegex3 = /([A-Z]{3})([A-Z]{3})([A-Z]{3})\s*(\d{3,4})/;
    let routeRegex2 = /([A-Z]{3})([A-Z]{3})([A-Z0-9]{2})\s*(\d{3,4})/;
    let route = data.match(routeRegex3);
    let airlineLength = 3;

    if (!route) {
        route = data.match(routeRegex2);
        airlineLength = 2;
    }

    if (!route) return result;

    const routeRegex = airlineLength === 3 ? routeRegex3 : routeRegex2;
    const routeIndex = data.search(routeRegex);
    const [passenger, pnr] = splitPassengerAndPNR(data.slice(0, routeIndex).trimEnd());

    result.passenger = passenger;
    result.pnr = pnr;
    result.from = airportName(route[1]);
    result.to = airportName(route[2]);
    result.airline2Letter = route[3];
    result.flightNo = String(parseInt(route[4])); // Convert to int first to remove preceding 0s

    // Try to get the full airline name
    // easyJet Switzerland (EZS) and Europe (EJU) are not in the list of airline codes
    if (result.airline2Letter === "EZS" || result.airline2Letter === "EJU") {
        result.airlineFull = "easyJet";
    } else {
        try {
            // If it's a 2-character airline code (likely IATA code)
            result.airlineFull = airlines.findWhere({iata: result.airline2Letter}).get("name");
        } catch {
            try {
                // If it's a 3-character airline code (likely ICAO code)
                result.airlineFull = airlines.findWhere({icao: result.airline2Letter}).get("name");
            } catch {
                result.airlineFull = "";
            }
        }
    }

    const after = data.slice(routeIndex + route[0].length).trimStart();

    /*
    Next, handle Julian day + cabin class + seat number
    Julian day is (usually) 1-3 digits
    Cabin class is (usually) a single letter
    Seat number is (usually) 1-3 digits plus a letter
    Example: 152Y047A (152nd day of the year, cabin class Y, seat 47A)
    */
    let jcs = after.match(/^(\d{1,3})\s*([A-Z])(\d{1,3})([A-Z])/);

    if (jcs) {
        result.seat = String(parseInt(jcs[3], 10)) + jcs[4];
        result.cabin = cabinClassName(jcs[2]); // Cabin class lookup
    } else {
        // When the cabin class is omitted in the string
        jcs = after.match(/^(\d{3})\s+(\d{1,3})([A-Z])/);

        if (!jcs) return result;

        result.seat = String(parseInt(jcs[2], 10)) + jcs[3];
        result.cabin = "";
    }

    result.date = julianToDate(jcs[1]);

    return result;
};

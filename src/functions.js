// functions.js

// Sumar dos números
function add(num1, num2) {
    return num1 + num2;
}


// Capitalizar la primera letra
function capitalize(str) {
    if (typeof str !== 'string' || str.length === 0) {
        return '';
    }
    return str.charAt(0).toUpperCase() + str.slice(1);
}

module.exports = {
    add,
    capitalize
};
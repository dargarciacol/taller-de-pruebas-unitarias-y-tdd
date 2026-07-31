const { calculateTotal, applyDiscount } = require('./cart');

describe('calculateTotal', () => {

    test('debe devolver la suma de tres precios', () => {
        expect(calculateTotal([10, 20, 30])).toBe(60);
    });

    test('debe devolver la suma de dos precios', () => {
        expect(calculateTotal([5, 5])).toBe(10);
    });

    test('debe devolver 0 cuando el arreglo está vacío', () => {
        expect(calculateTotal([])).toBe(0);
    });

    test('debe devolver el único elemento del arreglo', () => {
        expect(calculateTotal([42])).toBe(42);
    });

});

describe('applyDiscount', () => {

    test('debe aplicar un descuento del 10%', () => {
        expect(applyDiscount(100, 10)).toBe(90);
    });

    test('debe aplicar un descuento del 50%', () => {
        expect(applyDiscount(200, 50)).toBe(100);
    });

});
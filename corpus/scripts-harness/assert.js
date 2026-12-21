// ES5 port of ekuma's testdata/harness (0BSD, Hajime Hoshi), so that engines
// without ES6 syntax get as far as the test itself.
var assert = {
    sameValue: function (actual, expected) {
        if (actual === expected) {
            // Equal zeros have the same sign when their reciprocals match.
            if (actual !== 0 || 1 / actual === 1 / expected) return;
        } else if (actual !== actual && expected !== expected) {
            return;
        }
        throw new Test262Error("Values differ: actual=" + String(actual) + ", expected=" + String(expected));
    }
};

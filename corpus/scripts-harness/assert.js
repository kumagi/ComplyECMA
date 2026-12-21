// ES5 port of ekuma's internal/jstest/testdata/harness (0BSD, Hajime Hoshi), so
// that engines without ES6 syntax get as far as the test itself.
var assert = {
    sameValue: function (actual, expected, message) {
        if (actual === expected) {
            // Equal zeros have the same sign when their reciprocals match.
            if (actual !== 0 || 1 / actual === 1 / expected) return;
        } else if (actual !== actual && expected !== expected) {
            return;
        }
        throw new Test262Error((message === undefined ? "Values differ" : message) +
            ": actual=" + String(actual) + ", expected=" + String(expected));
    },
    throws: function (expected, fn, message) {
        try {
            fn();
        } catch (error) {
            assert.sameValue(error === undefined || error === null ? undefined : error.constructor, expected, message);
            return;
        }
        throw new Test262Error(message || "Expected an exception");
    },
    compareArray: function (actual, expected, message) {
        if (message === undefined) message = "Array";
        assert.sameValue(actual.length, expected.length, message + " length");
        for (var i = 0; i < expected.length; i++) {
            assert.sameValue(actual[i], expected[i], message + "[" + i + "]");
        }
    }
};

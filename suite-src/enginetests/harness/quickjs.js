// quickjs-ng tests/assert.js as globals.
// Verbatim ES5 port of upstream tests/assert.js (MIT, quickjs-ng).
(function () {
  var g = (typeof globalThis !== "undefined") ? globalThis
          : (function () { return this; })();

  g.assert = function (actual, expected, message) {
    if (arguments.length === 1)
      expected = true;
    if (typeof actual === typeof expected) {
      if (actual === expected) {
        if (actual !== 0 || (1 / actual) === (1 / expected))
          return;
      }
      if (typeof actual === "number") {
        if (isNaN(actual) && isNaN(expected))
          return;
      }
      if (typeof actual === "object") {
        if (actual !== null && expected !== null
        &&  actual.constructor === expected.constructor
        &&  actual.toString() === expected.toString())
          return;
      }
    }
    __ce.fail("assertion failed: got |" + actual + "|" +
                ", expected |" + expected + "|" +
                (message ? " (" + message + ")" : ""));
  };

  g.assertThrows = function (err, func) {
    var ex;
    ex = false;
    try {
      func();
    } catch (e) {
      ex = true;
      g.assert(__ce.isA(e, err), true, "wrong error class");
    }
    g.assert(ex, true, "exception expected");
  };

  g.assertArrayEquals = function (a, b) {
    if (!Array.isArray(a) || !Array.isArray(b))
      return g.assert(false);
    g.assert(a.length, b.length);
    a.forEach(function (value, idx) {
      g.assert(b[idx], value);
    });
  };
})();

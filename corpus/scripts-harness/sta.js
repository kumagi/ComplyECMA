// ES5 port of ekuma's testdata/harness (0BSD, Hajime Hoshi).
function Test262Error(message) {
    this.message = message === undefined ? "" : String(message);
    this.stack = new Error(this.message).stack;
}
Test262Error.prototype = Object.create(Error.prototype, {
    constructor: { value: Test262Error, writable: true, configurable: true },
    name: { value: "Test262Error", writable: true, configurable: true }
});

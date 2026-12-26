// ES5 port of ekuma's testdata/harness (0BSD, Hajime Hoshi).
function Test262Error(message) {
    message = message === undefined ? "" : String(message);
    // Some engines refuse these assignments on an object that inherits from Error.prototype. The test has
    // failed by now, but that refusal would hide why.
    try { this.message = message; } catch (e) { Object.defineProperty(this, "message", { value: message, writable: true, configurable: true }); }
    try { this.stack = new Error(message).stack; } catch (e2) { }
}
// Plain assignments, because some small engines stop here otherwise: DMDScript has no Object.create,
// zhuzilin's dies of its second argument, LebJS cannot do Object.defineProperty. And Micro QuickJS
// wants the names of two catch variables to differ.
Test262Error.prototype = typeof Object.create === "function" ? Object.create(Error.prototype) : new Error();
Test262Error.prototype.constructor = Test262Error;
Test262Error.prototype.name = "Test262Error";

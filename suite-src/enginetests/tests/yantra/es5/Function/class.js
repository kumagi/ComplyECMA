/*---
description: yantra es5/Function/class.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var AmdLoader = (function () {
    function AmdLoader() {
        this.name = "loader";
    };
    AmdLoader.instance = new AmdLoader();
    return AmdLoader;
}());

assert.strictEqual(AmdLoader.instance.name,"loader");

;__ce.end(undefined);

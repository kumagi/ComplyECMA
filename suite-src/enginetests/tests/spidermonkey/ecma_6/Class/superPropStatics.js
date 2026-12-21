/*---
description: sm ecma_6/Class/superPropStatics.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-ecma_6-Class-shell.js, sm-shell.js]
flags: [noStrict]
---*/
class base {
    constructor() { }
    static found() {
        this.foundCalled = true;
    }
    static get accessor() {
        assertEq(this, derived);
        return 45;
    }
    notFound() { }
}

class derived extends base {
    constructor() { }

    static found() { throw "NO!"; }
    static get accessor() { throw "NO!"; }

    static test() {
        assertEq(super["notFound"], undefined);
        super.found();

        // foundCalled is set on |derived| specifically.
        let calledDesc = Object.getOwnPropertyDescriptor(derived, "foundCalled");
        assertEq(calledDesc.value, true);

        assertEq(super.accessor, 45);
    }
}

derived.test();

if (typeof reportCompare === 'function')
    reportCompare(0,0,"OK");

;__ce.end(undefined);

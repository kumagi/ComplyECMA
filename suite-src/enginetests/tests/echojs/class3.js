/*---
description: echojs class3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

class Supest {
    constructor(foo) {
        console.log("Supest " + foo);
    }
}

class Super extends Supest {
    constructor(foo) {
        super();
        console.log("Super " + foo);
        this.foo = foo;
    }
}

class Sub extends Super {
    constructor(foo) {
        super(foo);
        console.log(this.foo);
    }
}

var s = new Sub(50);

;__ce.end("Supest undefined\nSuper 50\n50\n");

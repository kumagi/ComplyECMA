/*---
description: duk dev/test-dev-call-through-this.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
g this.name: myThis
f this.name: myThis
===*/

/* Ensure that calling through 'this' preserves this binding. */

function f() {
    print('f this.name:', this.name);
}

function g() {
    print('g this.name:', this.name);
    this.f();
}

var myThis = {
    name: 'myThis',
    f: f
};

g.call(myThis);


;__ce.end("g this.name: myThis\nf this.name: myThis\n");

/*---
description: duk bug/test-bug-func-closure-fnum.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
foo,foo
===*/

/* This used to have a bug: closure numbers would get incorrectly used. */

function F() {
    this.values = [];
}
F.prototype.f = function() {
    this.values[this.values.length] = 'foo';
}
F.prototype.g = function() {
    this.values[this.values.length] = 'bar';
}

function test() {
    var obj = new F();
    obj.f();
    obj.f();
    print(obj.values);
}

test();


;__ce.end("foo,foo\n");

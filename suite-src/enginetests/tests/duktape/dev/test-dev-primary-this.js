/*---
description: duk dev/test-dev-primary-this.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  PrimaryExpression -> 'this'
 */

function printThisProperty(propName) {
    print(this[propName]);
}

/*===
Infinity
true
bar
===*/

/* 'this' */

var this_obj = { 'foo': 'bar' };

this.is_global = true;

// global object
print(this.Number.POSITIVE_INFINITY);

// global object
printThisProperty('is_global');

// forced binding
printThisProperty.call(this_obj, 'foo');


;__ce.end("Infinity\ntrue\nbar\n");

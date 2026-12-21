/*---
description: duk dev/test-dev-define-properties-2.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
FOO GET
BAR GET
===*/

/* A pretty basic test: use Object.defineProperties() to create two
 * getter properties.
 */

var obj={};
Object.defineProperties(obj, {
    foo: { get: function() { print("FOO GET"); } },
    bar: { get: function() { print("BAR GET"); } }
});

void obj.foo;
void obj.bar;


;__ce.end("FOO GET\nBAR GET\n");

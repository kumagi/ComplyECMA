/*---
description: duk bi-promise/test-bi-promise-thenable-detect.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict, async]
---*/
/*---
duktape_polyfills:
  promise: true
---*/

/*===
done
O1.then
===*/

// Thenable objects are detected purely by duck typing: if the resolve value is
// an object with a callable .then(), it's treated as a thenable.  The .then()
// property may be own or inherited.

var O1 = { then: function () { print('O1.then'); } };
var O2 = { them: function () { print('O1.them'); } };
var O3 = { then: 123 };
Promise.resolve().then(function () { return O1; });
Promise.resolve().then(function () { return O2; });
Promise.resolve().then(function () { return O3; });

print('done');


;__ce.end("done\nO1.then\n", $DONE);

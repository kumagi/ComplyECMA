/*---
description: duk dev/test-dev-array-tostring-nonarray.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
JOIN
===*/

/* Array prototype functions are generic and can be used with objects
 * other than arrays.  Here, for instance, we use Array.prototype.toString()
 * on a custom object.
 *
 * Because the custom object has a 'join' function, it is called.
 */

var obj = { join: function() { return 'JOIN'; } };

print(Array.prototype.toString.apply(obj));


;__ce.end("JOIN\n");

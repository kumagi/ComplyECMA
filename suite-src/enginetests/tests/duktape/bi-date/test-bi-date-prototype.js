/*---
description: duk bi-date/test-bi-date-prototype.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
Invalid Date
NaN
[object Date]
===*/

/* E5.1 Section 15.9.5: Date.prototype is a 'Date' instance (internal class
 * is "Date", and time value is NaN.
 */

print(Date.prototype.toString());
print(Date.prototype.getTime());
print(Object.prototype.toString.call(Date.prototype));


;__ce.end("Invalid Date\nNaN\n[object Date]\n");

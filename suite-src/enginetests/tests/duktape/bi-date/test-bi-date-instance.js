/*---
description: duk bi-date/test-bi-date-instance.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
[object Date]
===*/

// Date instance [[Class]] is "Date"

var d = new Date();
print(Object.prototype.toString.call(d));


;__ce.end("[object Date]\n");

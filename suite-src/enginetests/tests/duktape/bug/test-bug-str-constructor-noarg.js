/*---
description: duk bug/test-bug-str-constructor-noarg.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===

undefined

undefined
===*/

print(String());           // required to result in empty string: ""
print(String(undefined));  // required to result in "undefined"

print(new String().toString());           // required to result in empty string: ""
print(new String(undefined).toString());  // required to result in "undefined"


;__ce.end("\nundefined\n\nundefined\n");

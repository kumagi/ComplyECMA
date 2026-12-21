/*---
description: duk bi-global/test-bi-global-parseint-leadzero.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  parseInt() has no auto octal behavior and will parse octal
 *  look-alikes as decimal.
 */

/*===
777
778
779
===*/

print(parseInt('0777'));
print(parseInt('0778'));
print(parseInt('0779'));


;__ce.end("777\n778\n779\n");

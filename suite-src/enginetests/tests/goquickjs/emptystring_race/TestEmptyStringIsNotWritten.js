/*---
description: go-quickjs TestEmptyStringIsNotWritten
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("for (let i = 0; i < 100; i++) { \"\".replace(\"\", \"$'\"); /x*/.exec(\"\"); \"\".split(\"\") }"), "");

;__ce.end(undefined);

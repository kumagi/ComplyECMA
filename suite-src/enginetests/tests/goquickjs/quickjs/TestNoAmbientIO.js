/*---
description: go-quickjs TestNoAmbientIO
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof require
;
typeof process
;
typeof fetch
;
typeof XMLHttpRequest
;
typeof setTimeout
;
typeof setInterval
;
typeof Deno
;
typeof Bun
;
typeof __dirname
;
typeof module
;
checkEval(typeof exports, "undefined");

;__ce.end(undefined);

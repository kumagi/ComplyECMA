/*---
description: go-quickjs TestJSONEscapesLoneSurrogates
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify(String.fromCharCode(0xD83D))
;
checkEval(JSON.parse(JSON.stringify(String.fromCharCode(0xD83D))).charCodeAt(0), "55357");

;__ce.end(undefined);

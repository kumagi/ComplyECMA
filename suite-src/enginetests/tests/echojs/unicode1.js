/*---
description: echojs unicode1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// kangax's unicode codepoint escapes test

try {
    console.log("\\u{1d306}" == "\\ud834\\udf06");
} catch (e) {
    console.log(e);
}

;__ce.end("false\n");

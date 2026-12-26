/*---
description: echojs regexp5.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none
// kangax test for regexp y flag

try {
    var re = new RegExp("\\w");
    var re2 = new RegExp("\\w", "y");
    re.exec("xy");
    re2.exec("xy");
    console.log(re.exec("xy")[0] === "x" && re2.exec("xy")[0] === "y");
} catch (e) {
    console.log(e);
}

;__ce.end("true\n");

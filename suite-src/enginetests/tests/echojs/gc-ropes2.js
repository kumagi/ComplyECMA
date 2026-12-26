/*---
description: echojs gc-ropes2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function build() {
    var parts = [];
    for (var i = 0; i < 50; i++) parts.push("x" + i);
    var s = "";
    for (var i = 0; i < 50; i++) s = s + "," + parts[i];
    return s;
}
var out = build();
console.log(out.length);
console.log(out.substring(0, 30));

;__ce.end("190\n,x0,x1,x2,x3,x4,x5,x6,x7,x8,x9\n");

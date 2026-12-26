/*---
description: echojs continue1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
for (var i = 0; i < 3; i++) {
    switch (i) {
        case 1:
            continue;
        default:
            break;
    }
    console.log(i);
}

;__ce.end("0\n2\n");

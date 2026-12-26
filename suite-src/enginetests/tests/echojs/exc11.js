/*---
description: echojs exc11.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function foo(a) {
    switch (a) {
        case 0:
            console.log("0 case");
            try {
                console.log("before break");
                if (a == 0) break;
                console.log("after break");
            } catch (e) {
                /* nada */
            }
            break;
        case 1:
            console.log("1 case");
            break;
    }
}

foo(0);
foo(1);

;__ce.end("0 case\nbefore break\n1 case\n");

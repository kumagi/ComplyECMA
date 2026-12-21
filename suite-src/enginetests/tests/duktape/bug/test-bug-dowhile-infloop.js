/*---
description: duk bug/test-bug-dowhile-infloop.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Testcase for a bug reported by Aurélien Bouilland:
 *
 *  The do-while loop never terminates in Duktape 0.7.0.
 */

/*===
20
22
24
26
===*/

var i = 0;
do {
    if (i < 20) continue;
    print(i);
    if (i > 25) break;
    i++;
} while (++i < 30);


;__ce.end("20\n22\n24\n26\n");

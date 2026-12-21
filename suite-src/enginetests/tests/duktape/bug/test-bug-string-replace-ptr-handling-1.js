/*---
description: duk bug/test-bug-string-replace-ptr-handling-1.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Reported by https://github.com/bzyo.
 */

/*===
443016350
7
===*/

function main() {
    var v2 = "EPSILON".repeat(63288050);
    print(v2.length);
    var v3 = "EPSILON".replace(v2);
    print(v3.length);
}

main();


;__ce.end("443016350\n7\n");

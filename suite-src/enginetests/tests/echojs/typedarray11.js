/*---
description: echojs typedarray11.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none

let arr = Int32Array.of(44, 101, 34, 77, 1234);
console.log("{" + arr.join() + "}");
console.log("{" + arr.join(";") + "}");
console.log("{" + arr.join("--") + "}");
console.log("{" + arr.join(" ") + "}");
console.log("{" + arr.join(0) + "}");
console.log("{" + arr.join("                 ") + "}");

;__ce.end("{44,101,34,77,1234}\n{44;101;34;77;1234}\n{44--101--34--77--1234}\n{44 101 34 77 1234}\n{44010103407701234}\n{44                 101                 34                 77                 1234}\n");

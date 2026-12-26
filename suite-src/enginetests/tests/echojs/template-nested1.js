/*---
description: echojs template-nested1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none
function f(xs) {
    return `(${xs.map((p) => `${p}!`).join(", ")})`;
}
console.log(f(["a", "b"]));
console.log(`x${`y${1 + 1}z`}w`);

;__ce.end("(a!, b!)\nxy2zw\n");

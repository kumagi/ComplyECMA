/*---
description: echojs string-replace1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var str = "hello, world";

console.log(str.replace("hello, world", "i said: $&"));

// the tail after the match is preserved, including a single-character one
console.log("abc".replace("b", "x"));
console.log("abcd".replace("bc", "x"));
console.log("abc".replace("c", "x"));
console.log("abc".replace("b", "[$`]"));

;__ce.end("i said: hello, world\naxc\naxd\nabx\na[a]c\n");

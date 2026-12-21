/*---
description: lumen tests::template_literals
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
`outer ${`inner ${/[`]/.test("`")} ${1}`}`
;
checkEval(`hello`, "hello");
let x = 5; checkEval(`x is ${x}`, "x is 5");
let a=2,b=3; checkEval(`${a}+${b}=${a+b}`, "2+3=5");
checkEval(`${1}${2}${3}`, "123");
let o={n:'q'}; checkEval(`name: ${o.n}, up: ${o.n.toUpperCase()}`, "name: q, up: Q");
checkEval(`nested ${`a${1}b`} end`, "nested a1b end");
checkEval(`${[1,2,3].map(x=>x*2).join(',')}`, "2,4,6");

;__ce.end(undefined);

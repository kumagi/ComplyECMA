/*---
description: qjs function_source.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [onlyStrict]
---*/
"use strict"
const expect = "function f() { return 42 }"
function f() { return 42 }

{
    const actual = f.toString()
    if (actual !== expect) throw Error(actual)
}

{
    const f = eval(expect + "f")
    const actual = f.toString()
    if (actual !== expect) throw Error(actual)
}

;__ce.end(undefined);

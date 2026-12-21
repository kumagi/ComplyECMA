/*---
description: duk bug/test-bug-objlit-nocomma.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
SyntaxError
===*/

try {
    var obj = eval("({ 'foo': 1 'bar': 2 })");
    print(obj.foo, obj.bar);
} catch (e) {
    print(e.name);
}


;__ce.end("SyntaxError\n");

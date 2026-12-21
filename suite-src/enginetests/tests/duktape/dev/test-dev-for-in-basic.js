/*---
description: duk dev/test-dev-for-in-basic.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
foo -> 1
bar -> 2
===*/

obj = {foo:1,bar:2};

for (i in obj) {
    print(i,'->',obj[i]);
}


;__ce.end("foo -> 1\nbar -> 2\n");

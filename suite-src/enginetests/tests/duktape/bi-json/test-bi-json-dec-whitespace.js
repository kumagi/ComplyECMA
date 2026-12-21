/*---
description: duk bi-json/test-bi-json-dec-whitespace.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
1
1
SyntaxError
===*/

/* Allow leading and trailing whitespace, but no other garbage */

try {
    print(JSON.parse('1'));
} catch (e) {
    print(e.name);
}

try {
    print(JSON.parse('\t\n  1  \t\n'));
} catch (e) {
    print(e.name);
}

try {
    print(JSON.parse('1    x'));
} catch (e) {
    print(e.name);
}


;__ce.end("1\n1\nSyntaxError\n");

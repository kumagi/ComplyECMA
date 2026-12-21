/*---
description: duk bug/test-bug-throw-empty.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Duktape 0.11.0 would allow an empty throw statement.
 */

/*===
SyntaxError
SyntaxError
SyntaxError
===*/

try {
    eval('try { throw; } catch (e) { print(e); }');
} catch (e) {
    print(e.name);
}

try {
    eval('try { throw } catch (e) { print(e); }');
} catch (e) {
    print(e.name);
}

try {
    eval('try { throw\n } catch (e) { print(e); }');
} catch (e) {
    print(e.name);
}


;__ce.end("SyntaxError\nSyntaxError\nSyntaxError\n");

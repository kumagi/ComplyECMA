/*---
description: duk bug/test-bug-test262-u2028-u2029-handling.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
66
66
===*/

/* U+2028 and U+2029 were considered incorrectly as both line terminators
 * and white space characters (white space included category Z, not just
 * category Zs).  This caused odd behavior in code below: the U+2028 and
 * U+2029 terminate identifier parsing but are then skipped without producing
 * a lineterm token.  This breaks automatic semicolon insertion.
 */

var bar;

bar = -1;
eval("var foo\u2028bar = 66;");
print(bar);

bar = -1;
eval("var foo\u2028bar = 66;");
print(bar);


;__ce.end("66\n66\n");

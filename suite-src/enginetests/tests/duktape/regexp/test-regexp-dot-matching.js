/*---
description: duk regexp/test-regexp-dot-matching.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Dot matching, should not match line terminators; multiline mode etc.
 */

var r, t;

/*===
foo
fii
null
===*/

r = /f../;
t = r.exec('foo'); print(t);
t = r.exec('fii'); print(t);
t = r.exec('fi\n'); print(t);  // no match because line terminator

/* XXX: add more cases */


;__ce.end("foo\nfii\nnull\n");

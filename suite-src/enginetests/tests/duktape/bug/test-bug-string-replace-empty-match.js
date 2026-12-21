/*---
description: duk bug/test-bug-string-replace-empty-match.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
finished
foo
===*/

/* Empty match with a global RegExp caused an infinite loop. */

var t = 'foo'.replace(/(?:)/g, '');
print('finished');
print(t);


;__ce.end("finished\nfoo\n");

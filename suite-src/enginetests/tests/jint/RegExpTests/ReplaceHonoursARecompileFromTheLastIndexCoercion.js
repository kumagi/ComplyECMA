/*---
description: jint RegExpTests::ReplaceHonoursARecompileFromTheLastIndexCoercion
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var re = new RegExp('a', '');
re.lastIndex = { valueOf: function () { re.compile('b'); return 0; } };
var replaced = re[Symbol.replace]('b', 'pass');

var toGlobal = new RegExp('a', '');
toGlobal.lastIndex = { valueOf: function () { toGlobal.compile('a', 'g'); return 0; } };
toGlobal[Symbol.replace]('a', '');

var fromSticky = new RegExp('a', 'y');
fromSticky.lastIndex = { valueOf: function () { fromSticky.compile('a', ''); fromSticky.lastIndex = 9000; return 0; } };
fromSticky[Symbol.replace]('a', '');

checkEval(JSON.stringify([replaced, toGlobal.lastIndex, fromSticky.lastIndex]), "[\"pass\",1,9000]");

;__ce.end(undefined);

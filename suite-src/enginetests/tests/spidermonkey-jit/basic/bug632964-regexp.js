/*---
description: jit basic/bug632964-regexp.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var sText = "s";

for (var i = 0; i < 250000; ++i)
    sText += 'a\n';

sText += 'e';

var start = new Date();
var match = sText.match(/s(\s|.)*?e/gi);
//var match = sText.match(/s([\s\S]*?)e/gi);
//var match = sText.match(/s(?:[\s\S]*?)e/gi);
var end = new Date();

assertEq(match.length, 1);

;__ce.end(undefined);

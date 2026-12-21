/*---
description: sm ecma_5/RegExp/regress-576828.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_5-shell.js, sm-ecma_5-RegExp-shell.js, sm-shell.js]
flags: [noStrict]
---*/
var re = /(z\1){3}/;
var str = 'zzz';
var actual = re.exec(str);
var expected = makeExpectedMatch(['zzz', 'z'], 0, str);
checkRegExpMatch(actual, expected);

if (typeof reportCompare == 'function')
    reportCompare(true, true);

;__ce.end(undefined);

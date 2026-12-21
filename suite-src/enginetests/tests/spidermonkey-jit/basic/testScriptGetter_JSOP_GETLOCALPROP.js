/*---
description: jit basic/testScriptGetter_JSOP_GETLOCALPROP.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function test() {
    var a = {get p() { return 'q'; }};
    var s = '';
    for (var i = 0; i < 9; i++)
	s += a.p;
    assertEq(s, 'qqqqqqqqq');
}
test();

;__ce.end(undefined);

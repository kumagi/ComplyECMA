/*---
description: jit basic/testWithAndShadowing.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// see bug 470795
var o = [{},{},{i:42}]
var i;
var s = [];
for (var j = 0; j < 3; ++j) {
    with (o[j]) {
	for (i = 0; i < 2; ++i) {
	    s.push(j);
            s.push(i);
	} 
    }
}
assertEq(s.join(), '0,0,0,1,1,0,1,1,2,0,2,1');


;__ce.end(undefined);

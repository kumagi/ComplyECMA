/*---
description: jit basic/regexp-sticky-undef-capture.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var re = /abc(WHOO!)?def/y;
var input = 'abcdefabcdefabcdef';
var count = 0;
while ((match = re.exec(input)) !== null) {
    print(count++);
    assertEq(match[0], 'abcdef');
    assertEq(match[1], undefined);
}

;__ce.end(undefined);

/*---
description: sm ecma_5/Global/bug660612.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
try {
    decodeURIComponent('%ED%A0%80');
    assertEq(true, false, "expected an URIError");
} catch (e) {
  assertEq(e instanceof URIError, true);
  reportCompare(true,true);
}

;__ce.end(undefined);

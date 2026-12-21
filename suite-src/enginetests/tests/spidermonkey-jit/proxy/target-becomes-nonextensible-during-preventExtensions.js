/*---
description: jit proxy/target-becomes-nonextensible-during-preventExtensions.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Don't assert
var obj = {};
var proxy = new Proxy(obj, {
    get preventExtensions() {
        Object.preventExtensions(obj);
    }
});
Object.preventExtensions(proxy);

;__ce.end(undefined);

/*---
description: jit basic/bug842940.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
try { for (let v of wrapWithProto(Proxy.create({}), [])) { } } catch (e) {}

;__ce.end(undefined);

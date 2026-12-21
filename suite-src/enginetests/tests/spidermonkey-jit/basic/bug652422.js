/*---
description: jit basic/bug652422.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
try { (function() {
    var o = {};
    with (o) o='recorder not started, ';
    ('arguments' in o, false,
                  "property deletion observable")
})() } catch (e) {}

;__ce.end(undefined);

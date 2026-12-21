/*---
description: jit basic/evaluate-restore-options.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Bug 791157: the shell 'evaluate' function should properly restore the
// context's options.

try {
    evaluate('%', {noScriptRval: true});
} catch(e) {}
new Function("");

try {
  evaluate('new Function("");', {noScriptRval: true});
} catch (e) {}

;__ce.end(undefined);

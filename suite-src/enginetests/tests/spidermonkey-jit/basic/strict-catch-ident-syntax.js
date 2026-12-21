/*---
description: jit basic/strict-catch-ident-syntax.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
/* Parse correctly. */

function assignToClassListStrict(e) {
  "use strict";
  try {
    e.classList = "foo";
    ok(false, "assigning to classList didn't throw");
  } catch (e) { }
}

;__ce.end(undefined);

/*---
description: jit saved-stacks/bug-1149495.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
try {
  offThreadCompileScript('Error()', { lineNumber: (4294967295)});
  runOffThreadScript().stack;
} catch (e) {
  // Ignore "Error: Can't use offThreadCompileScript with --no-threads"
}

;__ce.end(undefined);

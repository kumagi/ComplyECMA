/*---
description: jit parser/modifier-yield-without-operand-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-lib-syntax.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "syntax.js");

var postfixes = [
  "yield) @",
  "yield} @",
  "yield] @",
];

function check_syntax_error(e, code) {
  // No need to check exception type
}

test_syntax(postfixes, check_syntax_error, true);

;__ce.end(undefined);

/*---
description: jit parser/modifier-arrow-rest.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-lib-syntax.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "syntax.js");

var postfixes = [
  "...foo) => 1 @",
];

function check_syntax_error(e, code) {
  assertEq(e instanceof SyntaxError, true);
}

test_syntax(postfixes, check_syntax_error, true);

;__ce.end(undefined);

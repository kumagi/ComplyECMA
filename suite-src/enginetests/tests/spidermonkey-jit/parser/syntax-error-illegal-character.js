/*---
description: jit parser/syntax-error-illegal-character.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-lib-syntax.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "syntax.js");

var JSMSG_ILLEGAL_CHARACTER = "illegal character";

var postfixes = [
  "@",
];

function check_syntax_error(e, code, name) {
  assertEq(e instanceof SyntaxError, true, name + ": " + code);
  assertEq(e.message, JSMSG_ILLEGAL_CHARACTER, name + ": " + code);
}

test_syntax(postfixes, check_syntax_error, false);

;__ce.end(undefined);

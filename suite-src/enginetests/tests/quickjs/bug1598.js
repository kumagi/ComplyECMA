/*---
description: qjs bug1598.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
// Test ClassSetReservedPunctuators: &, -, !, #, %, ,, :, ;, <, =, >, @, `, and ~
assert(new RegExp("[\\q{\\-}]", "v").test("-"), true);
assert(new RegExp("[\\q{\\&}]", "v").test("&"), true);
assert(new RegExp("[\\q{\\!}]", "v").test("!"), true);
assert(new RegExp("[\\q{\\#}]", "v").test("#"), true);
assert(new RegExp("[\\q{\\%}]", "v").test("%"), true);
assert(new RegExp("[\\q{\\,}]", "v").test(","), true);
assert(new RegExp("[\\q{\\:}]", "v").test(":"), true);
assert(new RegExp("[\\q{\\;}]", "v").test(";"), true);
assert(new RegExp("[\\q{\\<}]", "v").test("<"), true);
assert(new RegExp("[\\q{\\=}]", "v").test("="), true);
assert(new RegExp("[\\q{\\>}]", "v").test(">"), true);
assert(new RegExp("[\\q{\\@}]", "v").test("@"), true);
assert(new RegExp("[\\q{\\`}]", "v").test("`"), true);
assert(new RegExp("[\\q{\\~}]", "v").test("~"), true);

// Also test negative cases
assertThrows(SyntaxError, () => new RegExp("\\-", "v").test("-"));
assertThrows(SyntaxError, () => new RegExp("\\%", "v").test("%"));
assertThrows(SyntaxError, () => new RegExp("[\\&]", "u").test("&"));
;__ce.end(undefined);

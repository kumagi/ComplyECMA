/*---
description: duk dev/test-dev-primary-literal.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  PrimaryExpression -> Literal
 */

/*===
null
true
false
123
65
33
foo
foo
===*/

/* Literal:
 *   -> NullLiteral    -> 'null'
 *   -> BooleanLiteral -> 'true' | 'false'
 *   -> NumericLiteral -> DecimalLiteral | HexIntegerLiteral | OctalIntegerLiteral (compatibility)
 *   -> StringLiteral  -> '"' chars '"' | "'" chars "'"
 *   -> RegularExpressionLiteral
 */

print(null);
print(true);
print(false);
print(123);
print(0x41);

// = 4*8+1 = 33
print(041);

// XXX: 077, 088, 099 -> V8 accepts 088 and 099 as decimal literals

print("foo");
print('foo');


;__ce.end("null\ntrue\nfalse\n123\n65\n33\nfoo\nfoo\n");

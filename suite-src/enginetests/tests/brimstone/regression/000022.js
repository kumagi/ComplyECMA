/*---
description: brimstone regression/000022.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

assert.compareArray(/(?:\1(a)){2,}/.exec("aa"), ["aa", "a"]);
assert.compareArray(/((\3|b)\2(a)){2,}/.exec("bbaababbabaaaaabbaaaabba"), ["bbaa", "a", "", "a"]);


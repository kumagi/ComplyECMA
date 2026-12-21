/*---
description: lumen tests::regexp_symbol_methods
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
typeof RegExp.prototype[Symbol.replace]
;
typeof RegExp.prototype[Symbol.match]
;
checkEval(/b/[Symbol.replace]('abc','X'), "aXc");
checkEval(/\d/g[Symbol.match]('a1b2').join(','), "1,2");
checkEval(/b/[Symbol.search]('abc'), "1");
checkEval(/,/[Symbol.split]('a,b,c').join('|'), "a|b|c");
checkEval([.../\d/g[Symbol.matchAll]('a1b2')].length, "2");
});

testCase(1, function () {
checkThrows("TypeError", function () {
RegExp.prototype[Symbol.match].call({}, 'x')
});
});

;__ce.end(undefined);

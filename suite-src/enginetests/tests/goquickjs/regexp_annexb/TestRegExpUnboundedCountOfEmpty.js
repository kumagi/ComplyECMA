/*---
description: go-quickjs TestRegExpUnboundedCountOfEmpty
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([/.(?=Z){2,}/.exec("a bZ cZZ")[0], /.(?=Z){2,}?/.exec("a bZ")[0], /.(?!Z){3,}/.exec("aZ b")[0]].join(), "b,b,Z");
});

testCase(1, function () {
checkEval(JSON.stringify([/(a|){2,}b/.exec("aab"), /(a|){3,}b/.exec("ab"), /(){2,}x/.exec("x")]), "[[\"aab\",\"a\"],[\"ab\",\"\"],[\"x\",\"\"]]");
});

;__ce.end(undefined);

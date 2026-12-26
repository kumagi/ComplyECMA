/*---
description: SandboxJS function_replacements
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkEval((function () {
const list = []; const push = list.push; return push.name
})(), "push");
});

testCase(2, function () {
checkEval((function () {
const list = []; const other = []; const push = list.push; const rebound = push.bind(other); rebound(3); return [list.join(','), other.join(','), rebound.name].join('|')
})(), "|3|bound push");
});

testCase(3, function () {
checkEval((function () {
const list = []; const other = []; const push = list.push; const rebound = push.bind(other, 3, 4); rebound(); return [list.join(','), other.join(','), rebound.name, rebound.length].join('|')
})(), "|3,4|bound push|0");
});

testCase(4, function () {
checkEval((function () {
const list = []; const other = []; const third = []; const push = list.push; const rebound = push.bind(other, 3); const reboundAgain = rebound.bind(third, 4); reboundAgain(5); return [list.join(','), other.join(','), third.join(','), reboundAgain.name].join('|')
})(), "|3,4,5||bound bound push");
});

;__ce.end(undefined);

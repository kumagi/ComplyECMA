/*---
description: jint ArrayLaneReplacedNextTests::APrototypeChangeLeavesTheFlagClearAndTheLanesRight
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var P = Object.getPrototypeOf([][Symbol.iterator]()); var IP = Object.getPrototypeOf(P); var f = function () { return { done: true, value: undefined }; };
;
Object.setPrototypeOf(P, { __proto__: IP, next: f })
;
var [x] = [1, 2]; checkEval(JSON.stringify([[...[1, 2]], x, ((...a) => a)(...[1, 2]), (([y]) => y)([1, 2])]), "[[1,2],1,[1,2],1]");
});

testCase(1, function () {
var P = Object.getPrototypeOf([][Symbol.iterator]()); var IP = Object.getPrototypeOf(P); var f = function () { return { done: true, value: undefined }; };
;
Reflect.setPrototypeOf(P, { __proto__: IP, next: f })
;
var [x] = [1, 2]; checkEval(JSON.stringify([[...[1, 2]], x, ((...a) => a)(...[1, 2]), (([y]) => y)([1, 2])]), "[[1,2],1,[1,2],1]");
});

testCase(2, function () {
var P = Object.getPrototypeOf([][Symbol.iterator]()); var IP = Object.getPrototypeOf(P); var f = function () { return { done: true, value: undefined }; };
;
P.__proto__ = { __proto__: IP, next: f }
;
var [x] = [1, 2]; checkEval(JSON.stringify([[...[1, 2]], x, ((...a) => a)(...[1, 2]), (([y]) => y)([1, 2])]), "[[1,2],1,[1,2],1]");
});

testCase(3, function () {
var P = Object.getPrototypeOf([][Symbol.iterator]()); var IP = Object.getPrototypeOf(P); var f = function () { return { done: true, value: undefined }; };
;
Object.preventExtensions(P)
;
var [x] = [1, 2]; checkEval(JSON.stringify([[...[1, 2]], x, ((...a) => a)(...[1, 2]), (([y]) => y)([1, 2])]), "[[1,2],1,[1,2],1]");
});

;__ce.end(undefined);

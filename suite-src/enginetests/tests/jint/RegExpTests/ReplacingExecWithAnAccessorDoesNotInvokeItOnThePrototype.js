/*---
description: jint RegExpTests::ReplacingExecWithAnAccessorDoesNotInvokeItOnThePrototype
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var builtinExec = RegExp.prototype.exec;
var receivers = [];
Object.defineProperty(RegExp.prototype, 'exec', {
    configurable: true,
    get: function () { receivers.push(this); return builtinExec; }
});
var re = /a+/g;
var matched = 'aabbaa'.match(re);
Object.defineProperty(RegExp.prototype, 'exec', {
    value: builtinExec, writable: true, enumerable: false, configurable: true
});
checkEval(JSON.stringify([matched, receivers.length, receivers.every(function (r) { return r === re; })]), "[[\"aa\",\"aa\"],3,true]");

;__ce.end(undefined);

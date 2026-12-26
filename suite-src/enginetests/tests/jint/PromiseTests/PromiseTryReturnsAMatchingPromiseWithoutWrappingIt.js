/*---
description: jint PromiseTests::PromiseTryReturnsAMatchingPromiseWithoutWrappingIt
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
    var sentinel = Promise.resolve('x');
    var sameForBase = Promise.try(function () { return sentinel; }) === sentinel;

    class SubPromise extends Promise {}
    var subSentinel = SubPromise.resolve('y');
    var sameForSubclass = SubPromise.try(function () { return subSentinel; }) === subSentinel;

    // A foreign promise is still wrapped, and the abrupt path still builds from the receiver.
    var wrapped = SubPromise.try(function () { return sentinel; }) !== sentinel;
    var rejectedIsSubclass = SubPromise.try(function () { throw new Error('nope'); }) instanceof SubPromise;

    checkEval([sameForBase, sameForSubclass, wrapped, rejectedIsSubclass].join(','), "true,true,true,true");

;__ce.end(undefined);

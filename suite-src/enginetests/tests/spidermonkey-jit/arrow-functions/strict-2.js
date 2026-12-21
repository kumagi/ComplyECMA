/*---
description: jit arrow-functions/strict-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
// code in arrow function default arguments is strict if the body is strict

load(libdir + "asserts.js");

assertThrowsInstanceOf(
    () => Function("(a = function (obj) { with (obj) f(); }) => { 'use strict'; }"),
    SyntaxError);

assertThrowsInstanceOf(
    () => Function("(a = obj => { with (obj) f(); }) => { 'use strict'; }"),
    SyntaxError);

;__ce.end(undefined);

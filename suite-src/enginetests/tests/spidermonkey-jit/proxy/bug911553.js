/*---
description: jit proxy/bug911553.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
assertEq(
    ""+new Proxy(
        {toString:() => "inner toString"},
        {get:(t, pk) => (pk === "toString" ? () => "proxy toString" : t[pk])}),
    "proxy toString")
assertEq(
    ""+new Proxy(
        {valueOf:() => "inner valueOf"},
        {get:(t, pk) => (pk === "valueOf" ? () => "proxy valueOf" : t[pk])}),
    "proxy valueOf")

;__ce.end(undefined);

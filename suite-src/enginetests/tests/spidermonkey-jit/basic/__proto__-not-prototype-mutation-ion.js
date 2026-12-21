/*---
description: jit basic/__proto__-not-prototype-mutation-ion.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 */

function f()
{
  return { *__proto__() {}, __proto__: null };
}

for (var i = 0; i < 2e3; i++)
  f();

;__ce.end(undefined);

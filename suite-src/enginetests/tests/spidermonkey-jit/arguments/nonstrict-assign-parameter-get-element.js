/*---
description: jit arguments/nonstrict-assign-parameter-get-element.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 */

function assignParameterGetElement(a)
{
  a = 17;
  return arguments[0];
}

for (var i = 0; i < 5; i++)
  assertEq(assignParameterGetElement(42), 17);

;__ce.end(undefined);

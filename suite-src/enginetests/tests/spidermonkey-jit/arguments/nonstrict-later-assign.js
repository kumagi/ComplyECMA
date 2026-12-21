/*---
description: jit arguments/nonstrict-later-assign.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-lib-array-compare.js, sm-shell.js]
flags: [noStrict]
---*/
/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 */
load(libdir + 'array-compare.js');

function getLaterAssign(a)
{
  var o = arguments;
  a = 17;
  return o;
}

var a1, a2;
for (var i = 0; i < 5; i++)
  a1 = getLaterAssign(1);

assertEq(arraysEqual(a1, [17]), true);

;__ce.end(undefined);

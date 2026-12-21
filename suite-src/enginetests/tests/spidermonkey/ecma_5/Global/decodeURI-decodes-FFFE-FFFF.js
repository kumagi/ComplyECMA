/*---
description: sm ecma_5/Global/decodeURI-decodes-FFFE-FFFF.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
// Any copyright is dedicated to the Public Domain.
// http://creativecommons.org/licenses/publicdomain/

//-----------------------------------------------------------------------------
var BUGNUMBER = 520095;
var summary =
  "decodeURI{,Component} should return the specified character for " +
  "'%EF%BF%BE' and '%EF%BF%BF', not return U+FFFD";

print(BUGNUMBER + ": " + summary);

/**************
 * BEGIN TEST *
 **************/

assertEq(decodeURI("%EF%BF%BE"), "\uFFFE");
assertEq(decodeURI("%EF%BF%BF"), "\uFFFF");
assertEq(decodeURIComponent("%EF%BF%BE"), "\uFFFE");
assertEq(decodeURIComponent("%EF%BF%BF"), "\uFFFF");

/******************************************************************************/

if (typeof reportCompare === "function")
  reportCompare(true, true);

print("All tests passed!");

;__ce.end(undefined);

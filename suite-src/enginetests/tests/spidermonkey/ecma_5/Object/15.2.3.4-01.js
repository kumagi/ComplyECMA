/*---
description: sm ecma_5/Object/15.2.3.4-01.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 * Contributor:
 *   Jeff Walden <jwalden+code@mit.edu>
 */

//-----------------------------------------------------------------------------
var BUGNUMBER = 518663;
var summary =
  'Object.getOwnPropertyNames should play nicely with enumerator caching';

print(BUGNUMBER + ": " + summary);

/**************
 * BEGIN TEST *
 **************/

for (var p in JSON);
var names = Object.getOwnPropertyNames(JSON);
assertEq(names.length >= 2, true,
         "wrong number of property names?  [" + names + "]");
assertEq(names.indexOf("parse") >= 0, true);
assertEq(names.indexOf("stringify") >= 0, true);

/******************************************************************************/

reportCompare(true, true);

print("All tests passed!");

;__ce.end(undefined);

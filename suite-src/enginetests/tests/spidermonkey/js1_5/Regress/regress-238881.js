/*---
description: sm js1_5/Regress/regress-238881.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/* -*- indent-tabs-mode: nil; js-indent-level: 2 -*- */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

//-----------------------------------------------------------------------------
var BUGNUMBER = 238881;
var summary = 'const propagation for switch too aggressive';
var actual = '';
var expect = '';

printBugNumber(BUGNUMBER);
printStatus (summary);

const C=42;
function f(C,x)
{
  switch(x)
  {
  case C:
    return 1;
  default:
    return 0;
  }
}

actual = f(44,42);
expect = 0;
 
reportCompare(expect, actual, summary);

;__ce.end(undefined);

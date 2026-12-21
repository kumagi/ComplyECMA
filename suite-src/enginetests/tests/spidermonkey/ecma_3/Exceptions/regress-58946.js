/*---
description: sm ecma_3/Exceptions/regress-58946.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/* -*- indent-tabs-mode: nil; js-indent-level: 4 -*-
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

//-------------------------------------------------------------------------------------------------
var BUGNUMBER = '58946';
var stat =  'Testing a return statement inside a catch statement inside a function';

test();

function test() {
  enterFunc ("test");
  printBugNumber(BUGNUMBER);
  printStatus (stat);

  expect = 'PASS';

  function f()
  {
    try
    {
      throw 'PASS';
    }
    catch(e)
    {
      return e;
    }
  }

  actual = f();

  reportCompare(expect, actual, stat);

  exitFunc ("test");
}

;__ce.end(undefined);

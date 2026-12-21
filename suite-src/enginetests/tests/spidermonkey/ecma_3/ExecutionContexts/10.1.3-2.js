/*---
description: sm ecma_3/ExecutionContexts/10.1.3-2.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/* -*- indent-tabs-mode: nil; js-indent-level: 2 -*- */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

//-----------------------------------------------------------------------------
var BUGNUMBER = 395907;
var summary = 'eval of function declaration should change existing variable';
var actual = '';
var expect = '';


//-----------------------------------------------------------------------------
test();
//-----------------------------------------------------------------------------

function test()
{
  enterFunc ('test');
  printBugNumber(BUGNUMBER);
  printStatus (summary);
 
  expect = 'typeof x: number, typeof x: function, x(): true';
  var x = "string";
  function f () {
    var x = 0;
    actual += 'typeof x: ' + (typeof x) + ', ';
    eval('function x() { return true; }');
    actual += 'typeof x: ' + (typeof x) + ', ';
    actual += 'x(): ' + x();
  }
  f();

  reportCompare(expect, actual, summary);

  exitFunc ('test');
}

;__ce.end(undefined);

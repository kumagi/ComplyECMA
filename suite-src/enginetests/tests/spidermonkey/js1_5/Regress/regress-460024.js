/*---
description: sm js1_5/Regress/regress-460024.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/* -*- indent-tabs-mode: nil; js-indent-level: 2 -*- */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

//-----------------------------------------------------------------------------
var BUGNUMBER = 460024;
var summary = 'Regression from bug 451154';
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

  expect = 'PASS';
  actual = 'FAIL';

  jit(true);

  var js = 'Function.prototype.inherits = function(a) {' +
  '  actual = "PASS";' +
  '};' +
  'function f() { }' +
  'f.inherits();';
  function doeval(callback) { callback(js) };
  doeval(eval);

  jit(false);

  reportCompare(expect, actual, summary);

  exitFunc ('test');
}

;__ce.end(undefined);

/*---
description: sm js1_5/Regress/regress-315990.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/* -*- indent-tabs-mode: nil; js-indent-level: 2 -*- */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

//-----------------------------------------------------------------------------
var BUGNUMBER = 315990;
var summary = 'this.statement.is.an.error';
var actual = '';
var expect = '';

printBugNumber(BUGNUMBER);
printStatus (summary + ': function expression');

expect = 'TypeError';
try
{
  (function() {
    this.statement.is.an.error;
  })()
    }
catch(ex)
{
  printStatus(ex);
  actual = ex.name;
} 
reportCompare(expect, actual, summary + ': function expression');


printStatus (summary + ': top level');
try
{
  this.statement.is.an.error;
}
catch(ex)
{
  printStatus(ex);
  actual = ex.name;
} 
reportCompare(expect, actual, summary + ': top level');

;__ce.end(undefined);

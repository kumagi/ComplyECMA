/*---
description: sm js1_5/Regress/regress-290656.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/* -*- indent-tabs-mode: nil; js-indent-level: 2 -*- */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

//-----------------------------------------------------------------------------
var BUGNUMBER = 290656;
var summary = 'Regression from bug 254974';
var actual = 'No Error';
var expect = 'No Error';

printBugNumber(BUGNUMBER);
printStatus (summary);

function foo() {
  with(foo) {
    this["insert"] = function(){ var node = new bar(); };
  }
  function bar() {}
}

try
{
  var list = new foo();
  list.insert();
}
catch(e)
{
  actual = e + '';
}

reportCompare(expect, actual, summary);

;__ce.end(undefined);

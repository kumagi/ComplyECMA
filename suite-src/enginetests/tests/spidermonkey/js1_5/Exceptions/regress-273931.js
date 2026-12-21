/*---
description: sm js1_5/Exceptions/regress-273931.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/* -*- indent-tabs-mode: nil; js-indent-level: 2 -*- */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

//-----------------------------------------------------------------------------
var BUGNUMBER = 273931;
var summary = 'Pop scope chain in exception handling';
var actual = '';
var expect = 'ReferenceError';

printBugNumber(BUGNUMBER);
printStatus (summary);

status = summary + ' ' + inSection(1) + ' ';
try
{
  with ({foo:"bar"})
    throw 42;
}
catch (e)
{
  try
  {
    printStatus(foo);
  }
  catch(ee)
  {
    actual = ee.name;
  }
}
 
reportCompare(expect, actual, status);

status = summary + ' ' + inSection(2) + ' ';
try
{
  with ({foo:"bar"})
    eval("throw 42");
}
catch (e)
{
  try
  {
    printStatus(foo);
  }
  catch(ee)
  {
    actual = ee.name;
  }
}
 
reportCompare(expect, actual, status);

status = summary + ' ' + inSection(3) + ' ';
try
{
  var s = "throw 42";
  with ({foo:"bar"})
    eval(s);
}
catch (e)
{
  try
  {
    printStatus(foo);
  }
  catch(ee)
  {
    actual = ee.name;
  }
}
 
reportCompare(expect, actual, status);

;__ce.end(undefined);

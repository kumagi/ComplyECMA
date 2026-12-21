/*---
description: sm js1_5/Regress/regress-281930.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/* -*- indent-tabs-mode: nil; js-indent-level: 2 -*- */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

//-----------------------------------------------------------------------------
var BUGNUMBER = 281930;
var summary = 'this reference should point to global object in function expressions';
var actual = '';
var expect = '';

printBugNumber(BUGNUMBER);
printStatus (summary);

var global = this;

actual = function() { return this; }();
expect = global;
 
reportCompare(expect, actual, summary);

;__ce.end(undefined);

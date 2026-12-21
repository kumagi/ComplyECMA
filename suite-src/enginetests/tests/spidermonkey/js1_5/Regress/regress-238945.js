/*---
description: sm js1_5/Regress/regress-238945.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/* -*- indent-tabs-mode: nil; js-indent-level: 2 -*- */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

//-----------------------------------------------------------------------------
var BUGNUMBER = 238945;
var summary = '7.9.1 Automatic Semicolon insertion - allow token following do{}while()';
var actual = 'error';
var expect = 'no error';

printBugNumber(BUGNUMBER);
printStatus (summary);

function f(){do;while(0)return}f()
 
  actual = 'no error'
  reportCompare(expect, actual, summary);

;__ce.end(undefined);

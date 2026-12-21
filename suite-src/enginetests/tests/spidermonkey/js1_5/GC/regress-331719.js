/*---
description: sm js1_5/GC/regress-331719.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/* -*- indent-tabs-mode: nil; js-indent-level: 2 -*- */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

//-----------------------------------------------------------------------------
var BUGNUMBER = 331719;
var summary = 'Problem with String.replace running with WAY_TOO_MUCH_GC';
var actual = '';
var expect = '';

printBugNumber(BUGNUMBER);
printStatus (summary);
print('This test requires WAY_TOO_MUCH_GC');
 
expect = 'No';
actual = 'No'.replace(/\&\&/g, '&');

reportCompare(expect, actual, summary);

;__ce.end(undefined);

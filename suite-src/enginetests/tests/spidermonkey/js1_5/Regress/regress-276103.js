/*---
description: sm js1_5/Regress/regress-276103.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/* -*- indent-tabs-mode: nil; js-indent-level: 2 -*- */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

//-----------------------------------------------------------------------------
// testcase by Gianugo Rabellino <gianugo@apache.org>
var BUGNUMBER = 276103;
var summary = 'link foo and null bytes';
var actual = '';
var expect = '';

printBugNumber(BUGNUMBER);
printStatus (summary);
 

var testString = "test|string";
var idx = testString.indexOf("|");
var link = testString.substring(0, idx);
var desc = testString.substring(idx + 1);

expect = '<a href="test">string</a>';
actual = desc.link(link);

reportCompare(expect, actual, summary);


;__ce.end(undefined);

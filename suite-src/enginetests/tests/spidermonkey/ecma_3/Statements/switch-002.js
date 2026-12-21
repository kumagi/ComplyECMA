/*---
description: sm ecma_3/Statements/switch-002.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/* -*- indent-tabs-mode: nil; js-indent-level: 2 -*- */
/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 * Contributor: Jeff Walden
 */

var x = undefined;
var passed = false;
switch (x)
{
  case undefined:
    passed = true;
  default:
    break;
}
assertEq(passed, true);

reportCompare(true, true);

;__ce.end(undefined);

/*---
description: sm js1_8_5/regress/regress-583429.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-js1_8_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
// Any copyright is dedicated to the Public Domain.
// http://creativecommons.org/licenses/publicdomain/
// Contributor: Andreas Gal <gal@uci.edu>

assertEq(Object.getOwnPropertyNames(Array.prototype).indexOf("length") >= 0, true);

reportCompare("ok", "ok", "bug 583429");

;__ce.end(undefined);

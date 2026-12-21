/*---
description: sm js1_8_5/regress/regress-624968.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-js1_8_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
// Any copyright is dedicated to the Public Domain.
// http://creativecommons.org/licenses/publicdomain/
// Contributor: Bob Clary <bclary@bclary.com>

try {
    new {prototype: TypeError.prototype};
} catch (e) {}

reportCompare(0, 0, 'ok');

;__ce.end(undefined);

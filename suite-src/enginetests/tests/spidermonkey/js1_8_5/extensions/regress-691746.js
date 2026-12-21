/*---
description: sm js1_8_5/extensions/regress-691746.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-js1_8_5-shell.js, sm-js1_8_5-extensions-shell.js, sm-shell.js]
flags: [noStrict]
---*/
// Any copyright is dedicated to the Public Domain.
// http://creativecommons.org/licenses/publicdomain/

var obj = {};
try {
    obj.watch(QName(), function () {});
} catch (exc) {
}
gc();

reportCompare(0, 0, 'ok');

;__ce.end(undefined);

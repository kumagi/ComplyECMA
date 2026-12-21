/*---
description: sm ecma_5/extensions/Boolean-toSource.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 */

assertEq(raisesException(TypeError)('Boolean.prototype.toSource.call(42)'), true);
assertEq(raisesException(TypeError)('Boolean.prototype.toSource.call("")'), true);
assertEq(raisesException(TypeError)('Boolean.prototype.toSource.call({})'), true);
assertEq(raisesException(TypeError)('Boolean.prototype.toSource.call(null)'), true);
assertEq(raisesException(TypeError)('Boolean.prototype.toSource.call([])'), true);
assertEq(raisesException(TypeError)('Boolean.prototype.toSource.call(undefined)'), true);
assertEq(raisesException(TypeError)('Boolean.prototype.toSource.call(new String())'), true);

assertEq(completesNormally('Boolean.prototype.toSource.call(true)'), true);
assertEq(completesNormally('Boolean.prototype.toSource.call(new Boolean(true))'), true);

reportCompare(true, true);

;__ce.end(undefined);

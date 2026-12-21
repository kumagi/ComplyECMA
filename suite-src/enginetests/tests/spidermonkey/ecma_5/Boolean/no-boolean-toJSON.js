/*---
description: sm ecma_5/Boolean/no-boolean-toJSON.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 * Author: Tom Schuster
 */

JSON.stringify(new Boolean(false), function(k, v) { 
    assertEq(typeof v, "object"); 
});

assertEq(Boolean.prototype.hasOwnProperty('toJSON'), false);

Object.prototype.toJSON = function() { return 2; };
assertEq(JSON.stringify(new Boolean(true)), "2");

if (typeof reportCompare === 'function')
    reportCompare(true, true);

;__ce.end(undefined);

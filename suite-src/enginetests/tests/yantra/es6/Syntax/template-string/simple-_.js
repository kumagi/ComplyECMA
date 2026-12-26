/*---
description: yantra es6/Syntax/template-string/simple-$.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var key = 'name';
var field = `_$_${key}`;
assert.strictEqual('_$_name', field);
;__ce.end(undefined);

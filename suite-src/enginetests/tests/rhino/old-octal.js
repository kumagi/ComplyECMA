/*---
description: rhino old-octal.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
assertThrows("function() { 'use strict'; 01; }", SyntaxError);
assertThrows("function() { 'use strict'; ({ 01: 1 }); }", SyntaxError);
assertEquals(8, (function() { return 010; })());
assertEquals(1, (function() { return ({ 010: 1 })[8]; })());

"success";

;__ce.end(undefined);

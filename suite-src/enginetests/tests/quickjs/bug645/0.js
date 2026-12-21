/*---
description: qjs bug645/0.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [onlyStrict]
---*/
"use strict";

const u8 = new Uint8Array(1);
u8[100] = 123; // Should not throw.

;__ce.end(undefined);

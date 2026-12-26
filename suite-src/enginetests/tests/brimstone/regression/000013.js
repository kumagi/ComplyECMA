/*---
description: brimstone regression/000013.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

Promise.resolve().then(Function);
Promise.resolve('a').then(eval);
Promise.resolve('a').then($262.evalScript);

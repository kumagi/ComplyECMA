/*---
description: brimstone regression/000014.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

async function* f() {}
f().return(Promise.reject());
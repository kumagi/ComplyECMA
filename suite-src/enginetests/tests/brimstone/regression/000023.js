/*---
description: brimstone regression/000023.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

assert(new RegExp('☺\\w', 'u').test('☺a'));
assert(new RegExp("☺[\\w--\\d]", "v").test('☺a'));
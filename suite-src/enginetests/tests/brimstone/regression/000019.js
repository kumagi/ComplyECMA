/*---
description: brimstone regression/000019.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

let program = 'let result = 0;\n';
for (let i = 0; i < (2 << 11); i++) {
  program += `try { const x${i} = ${i}; } catch (e) {}\n`;
}
program += 'throw new Test262Error();';

assert.throws(Test262Error, () => eval(program));
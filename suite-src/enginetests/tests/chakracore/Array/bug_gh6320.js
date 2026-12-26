/*---
description: chakracore Array/bug_gh6320.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
function f(array) {
  Array.prototype.push.call(array, 1);
  ' ' + array;
}

f([0]);
f([0]);
f(2.3023e-320);

print('PASS');

;__ce.end(undefined);

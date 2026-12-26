/*---
description: chakracore inlining/bug_gh6303.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
let i = 0;

function main() {
  if (i++ > 2) return;
  Array.prototype.sort.call(main, ()=>{})()++; // throws ref error
	Array.prototype.sort.call(main, ()=>{});
}

try { main(); }
catch {}

print('PASSED');

;__ce.end(undefined);

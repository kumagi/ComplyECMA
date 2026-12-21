/*---
description: lumen tests::sub_ten_area_fixes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var out = [];
             async function* g() { yield 1; }
             const it = g();
             it.next().then(r => out.push(r.value, r.done));
             it.next().then(r => out.push(r.value, r.done));
;
checkAsync(function () {
return out.join(',');
}, "1,false,,true");

;__ce.end(undefined, $DONE);

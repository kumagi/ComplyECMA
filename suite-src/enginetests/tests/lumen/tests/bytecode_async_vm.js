/*---
description: lumen tests::bytecode_async_vm
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

      var out = "";
      async function add(a, b){ return a + await Promise.resolve(b); }
      async function chain(){ let s = 0; for (let i=0;i<4;i++) s += await add(i, 10); return s; }
      const order = [];
      async function stepper(){ order.push(1); await 0; order.push(3); }
      async function main(){
        const c = await chain();          // 10+11+12+13 = 46
        const p = stepper(); order.push(2); await p;
        out = c + "|" + order.join("");
      }
      main();
;
checkAsync(function () {
return out;
}, "46|123");

;__ce.end(undefined, $DONE);

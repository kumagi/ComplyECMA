/*---
description: lumen tests::cold_async_defaults_and_fallbacks
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

      var count = 0, out = [];
      function next() { count++; return count; }
      function fail() { count++; throw 'default'; }
      async function defaults(a=next(), b=a+1) { return a + b; }
      async function rejected(a=fail()) { out.push('body'); }
      async function captured(a={}) { const get = () => a; await 0; return get() === a; }
      async function argumentsFallback() { return arguments[0] + await 2; }
      async function patternFallback({x=3}={}) { return x + await 1; }
      async function thenable() { return await { then(resolve) { resolve(7); } }; }
      async function caught() { try { return await Promise.reject('caught'); } catch(e) { return e; } }
      async function finalized() { try { return await 8; } finally { out.push('finally'); } }
      var scoped;
      with ({x: 11}) { scoped = async () => { await 0; return x; }; }
      async function main() {
        out.push(await defaults(), count);
        const p = rejected(); out.push('returned');
        try { await p; } catch(e) { out.push(e, count); }
        out.push(await captured(), await argumentsFallback(4), await patternFallback());
        out.push(await thenable(), await caught(), await finalized(), await scoped());
      }
      main();
;
checkAsync(function () {
return out.join('|');
}, "3|1|returned|default|2|true|6|4|finally|7|caught|8|11");

;__ce.end(undefined, $DONE);

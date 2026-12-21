/*---
description: lumen tests::bytecode_try_catch
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

      function f(x){ try { if (x<0) throw "neg"+x; return "ok"+x; } catch(e){ return "c:"+e; } }
      function native(){ try { null.x; } catch(e){ return e.constructor.name; } }
      function nested(){ try { try { throw "in"; } catch(e){ throw e+"!"; } } catch(e){ return "out:"+e; } }
      function noParam(){ try { throw 1; } catch { return "swallowed"; } }
      var out = "";
      async function ar(x){ try { return await Promise.reject("r"+x); } catch(e){ return "ac:"+e; } }
      async function main(){
        out = [f(2), f(-1), native(), nested(), noParam(), await ar(9)].join("|");
      }
      main();
;
checkAsync(function () {
return out;
}, "ok2|c:neg-1|TypeError|out:in!|swallowed|ac:r9");

;__ce.end(undefined, $DONE);

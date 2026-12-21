/*---
description: lumen tests::bytecode_property_inline_cache
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

      function readXY(o){ return o.x + "," + o.y; }
      let a = "";
      for (let i=0;i<5;i++) a += readXY({ x: i, y: i*2 }) + ";"; // monomorphic hits
      a += readXY({ z: 9, y: 100, x: 200 }) + ";";                // different slots -> revalidate
      a += readXY({ x: 1, get y(){ return 42; } }) + ";";          // accessor -> run getter
      const proto = { x: "PX" };
      const obj = Object.create(proto); obj.x = "OWN";
      function readX(o){ return o.x; }
      let b = readX(obj); delete obj.x; b += "," + readX(obj);      // own, then proto after delete
      function bump(o){ o.n = o.n + 1; return o.n; }
      const c1 = { n: 10 }, c2 = { n: 20 };
      let w = bump(c1) + "," + bump(c2) + "," + bump(c1);          // SetProp cache across objects
      checkEval(a + "|" + b + "|" + w, "0,0;1,2;2,4;3,6;4,8;200,100;1,42;|OWN,PX|11,21,12");
    

;__ce.end(undefined);

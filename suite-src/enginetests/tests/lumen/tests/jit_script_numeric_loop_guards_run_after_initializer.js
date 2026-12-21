/*---
description: lumen tests::jit_script_numeric_loop_guards_run_after_initializer
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var count=0,i,obs=1;
        globalThis.x=42;
        function change() {
            Object.defineProperty(globalThis,"x",{get(){count++;return obs},set(v){count++;obs=v}});
            return 0;
        }
        for(i=change();i<4;i++) x += i;
        if(count!==8 || obs!==7) throw "accessor";
        globalThis.y=100;
        let y=2;
        for(i=0;i<3;i++) y *= 2;
        if(y!==16 || globalThis.y!==100) throw "shadow";
        Object.defineProperty(globalThis,"z",{value:2,writable:false});
        for(i=0;i<2;i++) z += i;
        if(z!==2) throw "readonly";
        var obj={valueOf(){throw 21}}, caught=false;
        try {for(i=0;i<3;i++) obj &= i;} catch(e){caught=e===21}
        if(!caught || i!==0) throw "conversion";
        checkEval("ok", "ok");
    

;__ce.end(undefined);

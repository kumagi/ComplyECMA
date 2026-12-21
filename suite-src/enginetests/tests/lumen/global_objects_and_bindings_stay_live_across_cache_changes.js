/*---
description: lumen global_objects_and_bindings_stay_live_across_cache_changes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let lexical=1, reads=0;
        globalThis.mutableName=1;
        function read(){return [mutableName,lexical].join(':');}
        function invoke(){return mutableName();}
        function strictFn(){'use strict';return this===undefined;}
        const out=[];
        for(let i=0;i<20;i++) read();
        for(const x of [true,null,undefined,2n,'abc',{},-0,NaN,3.5]) {
            lexical=x; mutableName=x; out.push(read());
        }
        mutableName=strictFn;
        for(let i=0;i<50;i++)out.push(invoke());
        globalThis.otherKey=1;
        Object.defineProperty(globalThis,'mutableName',{
            get(){reads++;return strictFn;},configurable:true
        });
        out.push(invoke(),reads);
        delete globalThis.mutableName;
        try{invoke();}catch(e){out.push(e.name);}
        globalThis.mutableName=()=>49;
        out.push(invoke());
        function factory(x){
            function reader(){return x;}
            return [reader,v=>x=v];
        }
        const a=factory(1),b=factory(2);
        for(let i=0;i<30;i++){out.push(a[0](),b[0]());a[1](i);}
        checkEval(out.join('|'), "true:true|:|:|2:2|abc:abc|[object Object]:[object Object]|0:0|NaN:NaN|3.5:3.5|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|true|1|ReferenceError|49|1|2|0|2|1|2|2|2|3|2|4|2|5|2|6|2|7|2|8|2|9|2|10|2|11|2|12|2|13|2|14|2|15|2|16|2|17|2|18|2|19|2|20|2|21|2|22|2|23|2|24|2|25|2|26|2|27|2|28|2");
    

;__ce.end(undefined);

/*---
description: lumen constructor_fields_respect_default_order_and_observable_stores
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function Defaults(x,y){if(!x)x=7;this.y=y;this.x=x;this.copy=x;this.first=y;}
        function Repeat(x,y){this.x=x;this.x=y;this.ok=true;}
        function Strict(x,y){'use strict';this.x=x;this.y=4;}
        function run(F,x,y){return new F(x,y);}
        const out=[];
        for(const F of [Defaults,Repeat,Strict]){
            for(let i=0;i<500;i++)run(F,i,i+1);
            for(const x of [0,1,0n,{},'',false,undefined]){
                const r=run(F,x,"test");
                out.push(Object.keys(r),String(r.x),r.y,r.copy===r.x,r.first);
            }
            Object.defineProperty(F.prototype,"y",{writable:false,value:19});
            try{const r=run(F,0,"y");out.push(r.x,r.y);}catch(e){out.push(e.name);}
        }
        checkEval(out.join("|"), "y,x,copy,first|7|test|true|test|y,x,copy,first|1|test|true|test|y,x,copy,first|7|test|true|test|y,x,copy,first|[object Object]|test|true|test|y,x,copy,first|7|test|true|test|y,x,copy,first|7|test|true|test|y,x,copy,first|7|test|true|test|7|19|x,ok|test||false||x,ok|test||false||x,ok|test||false||x,ok|test||false||x,ok|test||false||x,ok|test||false||x,ok|test||false||y|19|x,y|0|4|false||x,y|1|4|false||x,y|0|4|false||x,y|[object Object]|4|false||x,y||4|false||x,y|false|4|false||x,y|undefined|4|true||TypeError");
    

;__ce.end(undefined);

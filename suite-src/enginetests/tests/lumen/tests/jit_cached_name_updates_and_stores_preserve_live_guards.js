/*---
description: lumen tests::jit_cached_name_updates_and_stores_preserve_live_guards
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function localCase() {
               let x=0, held={id:1}, coercions=0;
               function post(){return x++;}
               function pre(){return ++x;}
               function setX(v){x=v;}
               function current(){return x;}
               function setHeld(v){held=v;return held;}
               for(var i=0;i<600;i++) post();
               var p=post(), q=pre();
               setX({valueOf:function(){coercions++;return 9;}});
               var r=post(), old=held, next={id:2};
               return [p,q,r,current(),coercions,setHeld(next)===next,old.id].join(':');
             }
             globalThis.JIT_NAME_GLOBAL=0;
             function setGlobal(v){JIT_NAME_GLOBAL=v;}
             function incGlobal(){return JIT_NAME_GLOBAL++;}
             for(var i=0;i<600;i++) setGlobal(i);
             var before=JIT_NAME_GLOBAL, gets=0, sets=0, setterSeen=-1;
             Object.defineProperty(globalThis,'JIT_NAME_GLOBAL',{
               configurable:true,
               get:function(){gets++;return 40;},
               set:function(v){sets++;setterSeen=v;}
             });
             setGlobal(9);
             var old=incGlobal();
             var accessor=[before,setterSeen,old,JIT_NAME_GLOBAL,gets,sets].join(':');
             Object.defineProperty(globalThis,'JIT_NAME_GLOBAL',{
               configurable:true,value:7,writable:false
             });
             setGlobal(99);
             checkEval(localCase()+'|'+accessor+':'+JIT_NAME_GLOBAL, "600:602:9:10:1:true:1|599:41:40:40:2:2:7");

;__ce.end(undefined);

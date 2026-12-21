/*---
description: lumen tests::jit_array_push_pop_intrinsics_preserve_live_guards_and_ownership
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function pushOne(a,v){return a.push(v);}
             function popOne(a){return a.pop();}
             var warm=[];
             for(var i=0;i<700;i++) pushOne(warm,{id:i});
             for(var i=0;i<700;i++) popOne(warm);

             var held={id:41}, a=[];
             var n=pushOne(a,held), same=a[0]===held, out=popOne(a);

             var generic={length:0,push:Array.prototype.push};
             var gn=pushOne(generic,17);

             var setterSeen=-1;
             Object.defineProperty(Array.prototype,'0',{
               configurable:true,set:function(v){setterSeen=v;}
             });
             var guarded=[], sn=pushOne(guarded,23);
             delete Array.prototype[0];

             var locked=[];
             Object.defineProperty(locked,'length',{writable:false});
             var pushThrew=false;
             try{pushOne(locked,1);}catch(e){pushThrew=e instanceof TypeError;}

             var fixed=[];
             Object.defineProperty(fixed,'0',{
               value:9,writable:true,enumerable:true,configurable:false
             });
             fixed.length=1;
             var popThrew=false;
             try{popOne(fixed);}catch(e){popThrew=e instanceof TypeError;}

             var overridden=[];
             overridden.push=function(v){return v+100;};
             var override=pushOne(overridden,5);
             checkEval([n,same,out===held,a.length,gn,generic[0],generic.length,
              sn,setterSeen,guarded.length,guarded.hasOwnProperty('0'),
              pushThrew,locked.length,popThrew,fixed.length,override].join(':'), "1:true:true:0:1:17:1:1:23:1:false:true:0:true:1:105");

;__ce.end(undefined);

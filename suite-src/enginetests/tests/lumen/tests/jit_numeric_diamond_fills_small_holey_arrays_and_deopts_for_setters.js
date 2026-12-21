/*---
description: lumen tests::jit_numeric_diamond_fills_small_holey_arrays_and_deopts_for_setters
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var LIMIT=4;
             function Worker(){this.v=0}
             Worker.prototype.fill=function(packet){var i=0;while(i<LIMIT){this.v++;if(this.v>26)this.v=1;packet.a[i]=this.v;i++}return packet.a.join(',')};
             var w=new Worker,last;for(var n=0;n<600;n++)last=w.fill({a:new Array(4)});
             var seen=0;Object.defineProperty(Array.prototype,'0',{set(v){seen=v},configurable:true});
             var p={a:new Array(4)},out=w.fill(p);delete Array.prototype[0];
             checkEval([last,seen,Object.hasOwn(p.a,0),p.a[1],p.a.length,out].join('|'), "5,6,7,8|9|false|10|4|,10,11,12");

;__ce.end(undefined);

/*---
description: lumen tests::instanceof_default_intrinsic_and_override
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function A(){} function B(){} B.prototype=Object.create(A.prototype); var b=new B(); [b instanceof B,b instanceof A,b instanceof Array].join(',')
;
var calls=0; var rhs={[Symbol.hasInstance](v){calls++;return v===7}}; checkEval([(7 instanceof rhs),(8 instanceof rhs),calls].join(','), "true,false,2");
function C(){} var calls=0; var p=new Proxy({}, {getPrototypeOf(){calls++;return C.prototype}}); checkEval([(p instanceof C),calls].join(','), "true,1");
function A(){} var o=new A();
             function hit(v, C){ return v instanceof C; }
             for(var i=0;i<1000;i++) hit(o,A);
             var before=hit(o,A);
             A.prototype={};
             var after=hit(o,A), calls=0;
             Object.defineProperty(A, Symbol.hasInstance,
               {value:function(v){calls++;return v===o;}, configurable:true});
             checkEval([before,after,hit(o,A),calls].join(','), "true,false,true,1");

;__ce.end(undefined);

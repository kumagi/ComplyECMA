/*---
description: lumen jit::x64::array_loop::nested::forwarded_inputs_and_signed_squares_restart_atomically
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function Stats() {}
        Stats.prototype.energy = function(a, b, start, n) {
            var sum=0, prev=0, bias=start >> 1;
            for (var j=0; j<n; ++j) {
                var k=start+j, v=a[k], delta=v-prev;
                var square=delta*delta; b[k]=square+bias;
                var component=b[k]-bias;
                sum+=component;
                prev=v;
            }
            return sum;
        };
        Stats.prototype.rows = function(a,b,t,n) {
            for (var i=0; i<n; ++i) t[i]=this.energy(a,b,i*n,n);
        };
        Stats.prototype.offset = function(b,t,n) {
            for (var i=0; i<n; ++i)
                for (var j=0; j<n; ++j) b[i*n+j]+=t[i];
        };
        Stats.prototype.run = function(a,b,t,n) {
            this.rows(a,b,t,n);
            this.offset(b,t,n);
        };
        var s=new Stats(), a=new Array(4).fill(3), b=new Array(4).fill(0),
            t=new Array(2).fill(0);
        a[1]=1; a[3]=-2;
        s.run(a,b,t,2);
;

        function warm(){for(var i=0;i<299;++i) s.run(a,b,t,2)} warm();
;

        s.run(a,b,t,2);
        if(b.join()!=="22,17,44,60" || t.join()!=="13,34") throw 1;
;
checkEval((0, eval)("\n        // Overflow in the final square must not replay earlier aliased stores.\n        a[3]=70000;\n        s.run(a,a,t,2);\n        if(a[0]!==22 || a[1]!==17 || t[1]!==9+69997*69997) throw 2;\n        var effects=0, marker={};\n        a[1]={valueOf:function(){ ++effects; return 1.5 }};\n        Object.defineProperty(a,3,{get:function(){++effects;throw marker}});\n        try { s.run(a,b,t,2); throw 3 } catch(e) { if(e!==marker) throw e }\n        if(effects!==2 || b[0]!==484 || b[1]!==420.25) throw 4;\n        s.energy=function(a,b,i,n){b[i]=n;return 7};\n        s.run(a,b,t,2);\n        if(t.join()!==\"7,7\" || b[0]!==9 || b[2]!==9 || effects!==2) throw 5;\n    "), "undefined");

;__ce.end(undefined);

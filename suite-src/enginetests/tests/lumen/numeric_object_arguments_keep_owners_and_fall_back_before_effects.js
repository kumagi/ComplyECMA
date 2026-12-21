/*---
description: lumen numeric_object_arguments_keep_owners_and_fall_back_before_effects
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function dot(p) { return this.x*p.x+this.y*p.y; }
        function blend(a,b,w) { return (1-w)*a.x+w*b.x; }
        function sum(a,b,c,d) { return a.x+b.y+c.x+d.y; }
        function mixed(a) { return a.x+a; }
        function run() {
            const a={x:2,y:3,dot}, b={x:4,y:5}, c={x:6,y:7}, d={x:8,y:9};
            let t=0, hits=0, out=[];
            for(let i=0;i<400;i++) {
                t+=a.dot(b)+blend(a,b,.5)+sum(a,b,c,d);
            }
            out.push(t,a.dot(a),sum(a,b,c,a),sum(a,a,a,a),blend(b,b,.25));
            sum.x=3; sum.y=5;
            out.push(sum(sum,b,c,d),sum(a,b,c,sum),a.dot({x:7,y:9}));
            let m={x:3,valueOf(){hits++;return 4;}};
            for(let i=0;i<100;i++) t+=mixed(m);
            out.push(t,hits);
            Object.defineProperty(b,'x',{get(){hits++;b.y=11;return 8;}});
            out.push(a.dot(b),hits,b.y);
            Object.defineProperty(c,'x',{get(){hits++;throw 'stop';}});
            try { sum(a,b,c,d); } catch(e) { out.push(e,hits); }
            let p=new Proxy(d,{get(o,k){hits++;return o[k];}});
            out.push(a.dot(p),hits,a.x,b.y,d.y);
            return out.join('|');
        }
        checkEval(run(), "19200|13|16|10|4|23|18|41|19900|100|49|101|11|stop|102|43|104|2|11|9");
    

;__ce.end(undefined);

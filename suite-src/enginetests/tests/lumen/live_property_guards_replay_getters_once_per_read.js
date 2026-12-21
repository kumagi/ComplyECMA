/*---
description: lumen live_property_guards_replay_getters_once_per_read
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function dot(v) {return this.x*v.x+this.y*v.y+v.x;}
        function run(o,v) {let t=0;for(let i=0;i<150;i++) t+=o.dot(v); return t;}
        let a={x:2,y:3,dot}, b={x:5,y:6}, hits=0;
        let r=[run(a,b)];
        b.x=7; r.push(a.dot(b));
        Object.defineProperty(b,"x",{get(){return ++hits;}});
        r.push(a.dot(b),hits);
        let p=new Proxy({x:7,y:2},{get(t,k){hits++;return t[k];}});
        r.push(a.dot(p),hits);
        Object.defineProperty(a,"y",{get(){throw "stop";}});
        try{a.dot(b);}catch(e){r.push(e,hits);}
        checkEval(r.join(','), "4950,39,22,2,27,5,stop,6");
    

;__ce.end(undefined);

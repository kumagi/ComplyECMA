/*---
description: lumen tests::shared_field_creation_rechecks_displaced_prototypes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function fill(o, v) {
            "use strict";
            o.a=v; o.b=v; o.c=v; o.d=v; o.e=v; o.f=v;
            o.g=v; o.h=v; o.i=v; o.j=v; o.k=v; o.l=v;
        }
        var ps=[], trace=[], token={};
        for (var k=0;k<13;k++) ps.push({id:k});
        for (var i=0;i<1300;i++) fill(Object.create(ps[i%13]), token);
        var before=Object.create(ps[0]);
        fill(before,token);
        Object.defineProperty(ps[0],"j",{set:function(v){
            trace.push(this.i===v,v===token,Object.hasOwn(this,"k"));
            this.k=42;
        }});
        var changed=Object.create(ps[0]);
        fill(changed,token);
        trace.push(before.j===token,changed.k===token,Object.hasOwn(changed,"j"));
        Object.setPrototypeOf(ps[1],Object.defineProperty({},"c",{value:1}));
        var stopped=Object.create(ps[1]);
        try { fill(stopped, token); } catch(e) { trace.push(e.name,Object.keys(stopped)); }
        try { fill(Object.preventExtensions(Object.create(ps[2])),token); }
        catch(e) { trace.push(e.name); }
        checkEval(trace.join(":"), "true:true:false:true:true:false:TypeError:a,b:TypeError");
    

;__ce.end(undefined);

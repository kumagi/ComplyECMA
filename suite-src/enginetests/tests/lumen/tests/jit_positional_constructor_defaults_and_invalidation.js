/*---
description: lumen tests::jit_positional_constructor_defaults_and_invalidation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function Row(a,b){ this.a=a?a:42; this.b=b?b:"missing"; }
        var o={valueOf(){ throw "conversion"; }};
        for(var i=0;i<500;i++) {
            var r=new Row(o,o), s=new Row(-0,NaN);
            if(r.a!==o || r.b!==o || s.a!==42 || s.b!=="missing") throw "default";
        }
        if(new Row(false).b!=="missing" || new Row("",null,o).a!==42) throw "arity";
        var seen;
        Object.defineProperty(Row.prototype,"a",{set(v){seen=v}});
        var changed=new Row(0,o);
        if(seen!==42 || changed.hasOwnProperty("a") || changed.b!==o) throw "prototype";
        checkEval("ok", "ok");
    

;__ce.end(undefined);

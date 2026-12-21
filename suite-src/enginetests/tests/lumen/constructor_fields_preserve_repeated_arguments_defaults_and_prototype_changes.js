/*---
description: lumen constructor_fields_preserve_repeated_arguments_defaults_and_prototype_changes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function Row(key, value) {
            this.key = key;
            this.previous = value;
            this.active = true;
            this.current = value;
            this.label = key ? key : "missing";
            this.next = null;
        }
        function Forward() { this.init.apply(this,arguments); }
        Forward.prototype.init = Row;
        function create(F, k, v) { return new F(k, v, {unused:1}); }
        const out=[];
        for (const F of [Row, Forward]) {
            const token={id:42};
            for (let i=0;i<500;i++) {
                const r=create(F,i,token);
                if (r.previous!==token || r.current!==token) throw Error("lost argument");
            }
            for (const k of [false, 0, -0, NaN, "", null, undefined, 12, token]) {
                const r=create(F,k,token);
                out.push(Object.keys(r),Object.is(r.key,k),r.label,r.active,r.next,
                         r.previous===r.current,r.current===token);
            }
            const empty=new F();
            out.push(empty.label,empty.key,empty.previous,empty.current);
            const old=F.prototype;
            F.prototype=Object.create(old, {
                active:{set(x){out.push(x,this.previous===token, Object.keys(this));}}
            });
            const r=create(F,"changed",token);
            out.push(Object.keys(r),r.previous===r.current);
            F.prototype=old;
            Object.defineProperty(old,"next",{set(x){throw "setter";},configurable:true});
            try {create(F,0,token);} catch(e){out.push(e);}
            delete old.next;
            out.push(create(F,9,token).label);
        }
        Forward.prototype.init=function(x){this.key=x;this.next="changed";};
        out.push(create(Forward,42,{}).next);
        checkEval(out.join("|"), "key,previous,active,current,label,next|true|missing|true||true|true|key,previous,active,current,label,next|true|missing|true||true|true|key,previous,active,current,label,next|true|missing|true||true|true|key,previous,active,current,label,next|true|missing|true||true|true|key,previous,active,current,label,next|true|missing|true||true|true|key,previous,active,current,label,next|true|missing|true||true|true|key,previous,active,current,label,next|true|missing|true||true|true|key,previous,active,current,label,next|true|12|true||true|true|key,previous,active,current,label,next|true|[object Object]|true||true|true|missing||||true|true|key,previous|key,previous,current,label,next|true|setter|9|key,previous,active,current,label,next|true|missing|true||true|true|key,previous,active,current,label,next|true|missing|true||true|true|key,previous,active,current,label,next|true|missing|true||true|true|key,previous,active,current,label,next|true|missing|true||true|true|key,previous,active,current,label,next|true|missing|true||true|true|key,previous,active,current,label,next|true|missing|true||true|true|key,previous,active,current,label,next|true|missing|true||true|true|key,previous,active,current,label,next|true|12|true||true|true|key,previous,active,current,label,next|true|[object Object]|true||true|true|missing||||true|true|key,previous|key,previous,current,label,next|true|setter|9|changed");
    

;__ce.end(undefined);

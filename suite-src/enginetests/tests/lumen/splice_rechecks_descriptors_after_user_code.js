/*---
description: lumen splice_rechecks_descriptors_after_user_code
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function assert(x) { if (!x) throw Error('splice') }
        function edit(a,v) { return a.splice(1,1,v,a) }
        function literal(){ return [1,2,3] }
        let obj={}, a=literal(), r=edit(a,obj);
        assert(r[0]===2 && a[1]===obj && a[2]===a && a[3]===3 && literal().join()==='1,2,3');
        a=[];
        for(let k=0;k<160;k++) a.push(k);
        for(let k=0;k<80;k++) {
            assert(edit(a,obj)[0]===(k ? obj : 1));
            assert(a.splice(2,1)[0]===a && a.length===160 && a[159]===159);
        }
        assert(Object.keys(a).length===160 && Object.getOwnPropertyDescriptor(a,2).value===2);
        a=literal();
        a.constructor={get [Symbol.species](){ Object.defineProperty(a,2,{writable:false}); return Array }};
        let caught=false; try { edit(a,7) } catch(e) { caught=e instanceof TypeError }
        assert(caught && a.join()==='1,7,3,3');
        a=literal();
        Object.defineProperty(a,1,{get(){a.length=2;return 9},configurable:true});
        assert(a.splice(0,2).join()==='1,9' && a.length===1 && !(0 in a));
        a=literal();
        let seen=0;
        Object.defineProperty(Array.prototype,3,{set(v){seen=v}, configurable:true});
        edit(a,8); delete Array.prototype[3];
        assert(seen===3 && !(3 in a));
        a=Object.preventExtensions(literal());
        caught=false; try { edit(a,4) } catch(e) { caught=e instanceof TypeError }
        assert(caught && a.join()==='1,2,3');
        checkEval('ok', "ok");
    

;__ce.end(undefined);

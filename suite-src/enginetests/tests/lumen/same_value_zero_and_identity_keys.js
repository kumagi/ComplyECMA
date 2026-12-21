/*---
description: lumen same_value_zero_and_identity_keys
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw new Error('assertion failed'); }
             checkEval((function() { 
        const a={}, b={}, s=Symbol('x'), t=Symbol('x');
        const keys=[undefined,null,false,true,0,NaN,1,1n,'1',a,b,s,t,
                    123456789012345678901234567890n,'😀','\ud800'];
        const m=new Map(), set=new Set();
        keys.forEach((key,i)=>{m.set(key,i);set.add(key)});
        assert(m.size===keys.length && set.size===keys.length);
        keys.forEach((key,i)=>assert(m.get(key)===i && set.has(key)));
        assert(m.get(-0)===4 && m.get(0/0)===5);
        assert(m.get(BigInt('123456789012345678901234567890'))===13);
        assert(m.get(String.fromCodePoint(0x1f600))===14);
        assert(m.get(String.fromCharCode(0xd800))===15);
        m.set(-0,42); set.add(-0); m.set(0/0,43); set.add(0/0);
        assert(m.size===keys.length && set.size===keys.length);
        assert(m.get(0)===42 && m.get(NaN)===43);
        assert(Object.is([...new Map([[-0,1]]).keys()][0],0));
        assert(Object.is([...new Set([-0])][0],0));
        assert(!m.has({}) && !set.has(Symbol('x')));
     return 'ok'; })(), "ok");

;__ce.end(undefined);

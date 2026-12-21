/*---
description: lumen interpreter::constructor_body::tests::forwarding_derived_constructors_use_the_live_parent_and_target
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('constructor assertion');} 
            class A {
                constructor(x,y) {
                    if (x < 0) throw x;
                    if (x === 0) return {alternate:y};
                    this.args = [x,y,arguments.length];
                    this.target = new.target;
                }
            }
            class B { constructor(x,y) { this.sum = x + y; } }
            class D extends A { constructor(x,y) { super(x,y); } }
            for (let i=1;i<=150;i++) {
                const d=new D(i,2);
                assert(d.target===D && d.args.join()===i+',2,2' && d instanceof D);
            }
            assert(new D(0,7).alternate===7);
            assert(new D(1).args.join()==='1,,2');
            assert(new D(1,2,3).args.join()==='1,2,2');
            function Other(){}
            const alt=Reflect.construct(D,[3,4],Other);
            assert(alt.target===Other && alt instanceof Other);
            let error;
            try { new D(-1,2); } catch(e) { error=e; }
            assert(error===-1 && new D(4,5).target===D);
            Object.setPrototypeOf(D,B);
            assert(new D(4,7).sum===11);
            Object.setPrototypeOf(D,new Proxy(A,{construct(t,args,nt){return {nt, args};}}));
            assert(new D(1,2).nt===D);
            class Fields extends A { value=42; constructor(x,y) { super(x,y); } }
            class Reverse extends A { constructor(x,y) { super(y,x); } }
            class Defaults extends A { constructor(x=9,y) { super(x,y); } }
            assert(new Fields(2,3).value===42);
            assert(new Reverse(2,3).args.join()==='3,2,2');
            assert(new Defaults(undefined,3).args.join()==='9,3,2');
            ; checkEval('passed', "passed");

;__ce.end(undefined);

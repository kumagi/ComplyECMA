/*---
description: lumen jit::x64::scalar::tests::scalar_exits_preserve_owners_and_evaluation_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var storage = new Int32Array(16);
            function write(i, x) { return storage[(i + 1) & 15] = (x * 2 + 1) >>> 0; }
            function read(i) { return storage[(i + 1) & 15]; }
            function arithmetic(x,y) { var v = (x * 2 + y) >> 3; return v; }
            function check(ok) { if (!ok) throw Error("expression"); }
            for (var i=0; i<200; ++i) {
                check(write(i,i) === 2*i+1 && read(i) === 2*i+1);
                check(arithmetic(i,i) === Math.floor(3*i/8));
            }
            check(arithmetic(2**64,1) === 0);
            check(arithmetic(0,"128") === 16);
            var before = storage, events = "";
            var key = { valueOf() { events += "k"; storage = []; return 2; } };
            var rhs = { valueOf() { events += "v"; return -1; } };
            check(write(key,rhs) === 4294967295 && before[3] === -1 && !storage.length);
            check(events === "kv");
            storage = new Proxy({}, {
                get(o,k) { events += "r"+k; return 12; },
                set(o,k,x) { events += "s"+k+x; return true; }
            });
            check(read(1) === 12 && write(2,3) === 7);
            check(events === "kvr2s37");
            var thrown;
            try { write(Symbol(),rhs); } catch(e) { thrown = e instanceof TypeError; }
            check(thrown && events === "kvr2s37");
            // Keep operands live across multiple dependent typed reads.
            var mem = new Float64Array([2,4,6,8]);
            var map = new Uint32Array([3,2,1,0]);
            function mix(i,x) {
                var a = -x + (mem[map[i]] - (mem[i] * -2));
                return a;
            }
            function copy(i, x) { return mem[map[i]] = -mem[i] + x; }
            for (var i=0;i<512;i++) {
                var k=i&3;
                check(mix(k,i)===-i+(8-2*k)+4*(k+1));
                check(copy(k,10)===8-2*k);
            }
            check(Number.isNaN(mix(4,1)));
            check(copy(0,2)===0);
            check(copy(3,-0)===0 && Object.is(mem[0],-0));
            var log="", old=mem;
            map = new Proxy({}, { get(o,k){ log+="g"+k; mem=[11,22]; return 2; } });
            check(copy(0,4)===-7 && old[2]===-7 && log==="g0");
            mem=old;
            map = [1];
            var value={ valueOf(){ log+="x"; mem=null; return 9; } };
            check(copy(0,value)===9 && old[1]===9 && log==="g0x");
            var bytes = new Uint8Array(32);
            function sequence(i, j, x) {
                var prev=bytes[i];
                bytes[i]=prev+1;
                bytes[i+1]=bytes[i]+x;
                var next=bytes[j]+bytes[i];
                return next;
            }
            function assert(v){ if(!v) throw Error("replay"); }
            for(var i=0;i<300;++i){
                bytes[0]=i;
                assert(sequence(0,1,7)===((i+1)&255)+((i+8)&255));
            }
            bytes[0]=5;
            assert(Number.isNaN(sequence(0,32,7)) && bytes[0]===6 && bytes[1]===13);
            var first=bytes;
            var count=0;
            var operand={valueOf(){++count; bytes=new Uint8Array([10,20]); return 8;}};
            assert(sequence(0,1,operand)===30 && first[0]===7 && first[1]===15 && count===1);
            var fail={valueOf(){++count; throw 17;}};
            try {sequence(0,1,fail);} catch(e){assert(e===17);}
            assert(count===2 && bytes[0]===11 && bytes[1]===20);
            checkEval(true, "true");
        

;__ce.end(undefined);

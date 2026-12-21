/*---
description: lumen interpreter::element_access::tests::numeric_view_aliases_and_assignment_results
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var view;
            function load(a,k) { return a[k] }
            function store(a,k,x) { return a[k] = x }
            function captured(k,x) { return view[k] = x }
            function write(k,x) { view[k] = x }
            function read(k) { return view[k] }
            function overwrite(a,k,x) { a[k] = x }
            function test(C, expected) {
                var b = new ArrayBuffer(64), a = new C(b, 8, 3), alias = new C(b, 8);
                view = a;
                for (var j=0; j<64; j++) {
                    var k=j%3, x=4294967295;
                    overwrite(a,k,1);
                    if (read(k)!==1 || store(a,k,x)!==x || alias[k]!==expected) throw "local";
                    write(k,2);
                    if (load(a,k)!==2 || captured(k,x)!==x || read(k)!==expected) throw "captured";
                }
                if (store(a,-0,-0)!==0 || a[0]!==0) throw "negative zero";
                for (var key of [NaN, Infinity, -1, 0.5, 3, 4294967296, "-0"]) {
                    if (store(a,key,7)!==7 || load(a,key)!==undefined) throw "bounds";
                }
            }
            test(Int8Array,-1); test(Uint8Array,255);
            test(Int16Array,-1); test(Uint16Array,65535);
            test(Int32Array,-1); test(Uint32Array,4294967295);
            test(Float32Array,4294967296); test(Float64Array,4294967295);
            var a = new Uint32Array(1);
            for (var x of [1.5, -1.5, Infinity, NaN, 2**63+2048, -(2**63), 1e30]) {
                if (!Object.is(store(a,0,x), x) || load(a,0)!==(x>>>0)) throw "modulo";
            }
            var f = new Float64Array(1);
            if (!Object.is(store(f,0,-0),-0) || !Object.is(load(f,0),-0)) throw "sign";
            view = {get 0(){return 19},set 0(v){this.value=v}};
            if (captured(0,5)!==5 || read(0)!==19 || view.value!==5) throw "accessor";
            checkEval("ok", "ok");
        

;__ce.end(undefined);

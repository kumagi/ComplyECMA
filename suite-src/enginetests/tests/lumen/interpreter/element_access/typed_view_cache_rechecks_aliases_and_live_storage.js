/*---
description: lumen interpreter::element_access::tests::typed_view_cache_rechecks_aliases_and_live_storage
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function check(x) { if (!x) throw Error("stale view"); }
            var b = new ArrayBuffer(32, {maxByteLength: 4096});
            var view = new Int32Array(b, 4, 4);
            var fixed = view, tracking = new Uint8Array(b, 4);
            function put(k, v) { return view[k] = v; }
            function get(k) { return view[k]; }
            function poke(k, v) { tracking[k] = v; }
            for (var i=0; i<128; ++i) {
                check(put(i & 3, i) === i && get(i & 3) === i);
                poke(0, i);
                check(get(0) === i);
            }
            check(Object.is(put(-0, -0), -0) && get(0) === 0);
            check(put(0, 2 ** 63 + 2048) === 2 ** 63 + 2048 && get(0) === 2048);
            put(0, Infinity); check(get(0) === 0);
            put(0, 123);
            b.resize(12);
            check(get(0) === undefined && tracking[0] === 123);
            put(0, 99); check(tracking[0] === 123);
            b.resize(4096);
            check(get(0) === 123 && get(3) === 0);
            poke(4091, 53); check(tracking[4091] === 53);
            var copy = b.transfer();
            put(0, 7); poke(0, 9);
            check(get(0) === undefined && new Uint8Array(copy)[4] === 123);
            var views = [];
            for (var i=0; i<130; ++i) views.push(new Int16Array(2));
            for (var i=0; i<130; ++i) { view = views[i]; put(1, i); }
            for (var i=0; i<130; ++i) { view = views[i]; check(get(1) === i); }
            view = new Float32Array(4);
            check(put(0, 1.1) === 1.1 && get(0) === Math.fround(1.1));
            check(Object.is(put(2, -0), -0) && Object.is(get(2), -0));
            check(Number.isNaN(put(3, NaN)) && Number.isNaN(get(3)));
            view = new Uint8ClampedArray(1);
            put(0, 2.5); check(get(0) === 2);
            put(0, 3.5); check(get(0) === 4);
            view = new BigInt64Array(1);
            put(0, 23n); check(get(0) === 23n);
            view = {set 0(x) { throw x; }};
            var caught = false;
            try { put(0, 123); } catch(e) { caught = e === 123; }
            check(caught);
            checkEval(true, "true");
        

;__ce.end(undefined);

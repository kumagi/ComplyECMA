/*---
description: lumen array_input_observes_iterator_lookup_and_collects_before_conversion
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function check(ok, what) { if (!ok) throw Error(what); }
            const numbers = Array.from({length: 320}, (_, i) => 2 * i - 1);
            const copy = new Uint8Array(numbers);
            numbers[0] = 42;
            check(copy.length === 320 && copy[0] === 255 && copy[319] === 125, "numeric copy");

            let gets = 0;
            const a = [{valueOf(){ a[1] = 99; return 7; }}, 2];
            Object.defineProperty(a, Symbol.iterator, {get(){
                gets++;
                a[1] = 3;
                return Array.prototype.values;
            }});
            check(new Uint8Array(a).join() === "7,3" && gets === 1 && a[1] === 99, "snapshot");

            const sparse = [1,,3];
            const proto = Object.create(Array.prototype);
            Object.defineProperty(proto, "1", {get(){sparse.push(4); return 2;}});
            Object.setPrototypeOf(sparse, proto);
            check(new Uint8Array(sparse).join() === "1,2,3,4", "inherited getter");
            const custom = [5,6];
            custom[Symbol.iterator] = function*(){yield 8;};
            check(new Uint8Array(custom).join() === "8", "iterator override");

            const iterProto = Object.getPrototypeOf([].values());
            const original = iterProto.next;
            let lookups = 0;
            Object.defineProperty(iterProto, "next", {configurable:true, get(){
                lookups++;
                return function(){return {done:true}};
            }});
            check(new Uint8Array([1,2]).length === 0 && lookups === 1, "next getter");
            Object.defineProperty(iterProto, "next", {value:original, writable:true});
            checkEval("passed", "passed");
        

;__ce.end(undefined);

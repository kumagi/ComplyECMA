/*---
description: lumen tests::parse_int_numeric_prefix_and_coercion_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
parseInt('425642754649743400px') === 425642754649743400
;
checkEval(parseInt('-45276415650732820000.3') === -45276415650732820000, "true");

        function read(x, r) { return parseInt(x, r); }
        for (let i = 0; i < 500; ++i) read(i + 0.5, 10);
        let ok = true;
        for (let x of [-0, 0, -0.1, -1e-6, 9.999999999999997e-7, 1e-7,
                       1e21, -1.3e25, 9007199254740991, 9007199254740992,
                       Infinity, -Infinity, NaN, 42.99, -42.99]) {
            for (let r of [undefined, 0, -0, 10, 2, 16, 4294967306]) {
                ok = ok && Object.is(read(x, r), parseInt(String(x), r));
            }
        }
        let log = "";
        const radix = {valueOf() { log += "r"; return 2; }};
        const input = {toString() { log += "s"; return "101"; }};
        let a = read(input, radix), b = read(11.5, radix);
        try { read(10, {valueOf() { throw 7; }}); } catch (e) { log += e; }
        checkEval([ok, a, b, log, Object.is(parseInt(-0), 0), Object.is(parseInt(-0.2), -0)].join(), "true,5,3,srr7,true,true");
        

;__ce.end(undefined);

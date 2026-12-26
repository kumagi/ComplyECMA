/*---
description: ssrlive/javascript builtin_functions::test_typed_array_from_array_like_reads_and_maps_each_element
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const source = { 0: 42, 2: 44, length: 4 };
            const numbers = Float64Array.from(source);
            const bigints = BigInt64Array.from({ 0: 42n, length: 1 }, value => value);

            let getterThrew = false;
            const getterSource = { length: 1 };
            Object.defineProperty(getterSource, "0", {
                get() { throw "getter failure"; }
            });
            try {
                Float64Array.from(getterSource);
            } catch (error) {
                getterThrew = error === "getter failure";
            }

            let mapperThrew = false;
            try {
                BigInt64Array.from({ 0: 1n, length: 1 }, () => {
                    throw "mapper failure";
                });
            } catch (error) {
                mapperThrew = error === "mapper failure";
            }

            checkEval([
                numbers[0],
                Number.isNaN(numbers[1]),
                numbers[2],
                Number.isNaN(numbers[3]),
                bigints[0] === 42n,
                getterThrew,
                mapperThrew
            ].join("|"), "42|true|44|true|true|true|true");
        

;__ce.end(undefined);

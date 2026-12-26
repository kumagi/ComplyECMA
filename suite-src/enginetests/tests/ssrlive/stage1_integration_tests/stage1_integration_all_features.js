/*---
description: ssrlive/javascript stage1_integration_tests::stage1_integration_all_features
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        // Test Map operations
        let map = new Map();
        map.set('a', 1);
        map.set('b', 2);
        let mapSize = map.size;

        // Test Set operations
        let set = new Set([1, 2, 3]);
        let setSum = 0;
        for (let val of set) {
            setSum += val;
        }

        // Test generator function (basic functionality - implementation incomplete)
        function* simpleGen() {
            yield 10;
            yield 20;
        }
        let gen = simpleGen();
        let genType = typeof gen; // Should be 'object'
        let canCallNext = typeof gen.next === 'function'; // Should be true

        // Test Proxy
        let target = { value: 42 };
        let proxy = new Proxy(target, {
            get: function(target, prop) {
                if (prop === 'value') {
                    return target[prop] * 2;
                }
                return target[prop];
            }
        });
        let proxyValue = proxy.value;

        // Combine results
        checkEval(mapSize === 2 && setSum === 6 && genType === 'object' && canCallNext && proxyValue === 84, "true");
    

;__ce.end(undefined);

/*---
description: ssrlive/javascript atomics_tests::atomics_compare_exchange_preserves_index_error_order
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const values = new Int32Array(new SharedArrayBuffer(4));
        const order = [];
        const index = {
          valueOf() {
            order.push("index");
            return 1;
          }
        };
        let threwRangeError = false;

        try {
          Atomics.compareExchange(values, index, {
            valueOf() {
              order.push("expected");
              return 0;
            }
          }, 1);
        } catch (error) {
          threwRangeError = error instanceof RangeError;
        }

        checkEval(threwRangeError && order.join(",") === "index", "true");
    

;__ce.end(undefined);

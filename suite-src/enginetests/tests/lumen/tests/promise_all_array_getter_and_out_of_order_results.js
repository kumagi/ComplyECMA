/*---
description: lumen tests::promise_all_array_getter_and_out_of_order_results
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

            var result, finish, a = Array(301).fill(Promise.resolve(7));
            var pending = new Promise(r => { finish = r; });
            a.fill(pending, 0, 300);
            Object.defineProperty(a, 299, {get() { a[300] = 9; return pending; }});
            Promise.all(a).then(xs => { result = [xs.length, xs[0], xs[299], xs[300]].join(','); });
            finish(4);
;
checkAsync(function () {
return result;
}, "301,4,4,9");

;__ce.end(undefined, $DONE);

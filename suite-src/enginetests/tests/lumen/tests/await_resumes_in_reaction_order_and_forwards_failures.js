/*---
description: lumen tests::await_resumes_in_reaction_order_and_forwards_failures
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

        var order = [], resolve;
        var pending = new Promise(r => { resolve = r; });
        pending.then(() => order.push("before"));
        async function run() {
            order.push(await pending);
            try { await Promise.reject("caught"); } catch (e) { order.push(e); }
            order.push(await 42);
            return "done";
        }
        run().then().then(x => order.push(x));
        pending.then(() => order.push("after"));
        resolve("resume");
        order.push("sync");
        Promise.resolve().then(() => order.push("tick"));
;
checkAsync(function () {
return order.join();
}, "sync,before,resume,after,tick,caught,42,done");

;__ce.end(undefined, $DONE);

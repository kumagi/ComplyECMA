/*---
description: yantra es/2018/async-generator/async-gen1.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict, async]
---*/
function delay(n) {
    return new Promise((resolve) => {
        setTimeout(() => resolve(n), 10);
    });
}

async function* g1() {
    console.log("start");
    yield await delay(1);
    console.log("sent 1");
    yield await delay(2);
    console.log("sent 2");
    await delay(10);
    yield delay(3);
    console.log("sent 3");
}

async function test() {
    const a = [];
    // for (const x of g1()) {
    //     const i = await x;
    //     console.log(i);
    //     a.push(i);
    // }
    for await(const x of g1()) {
        a.push(x);
    }
    // assert.equal("1,2", a.toString());
    return a.join(",");
}

//var r = await test();
//console.log(r);
//assert.equal("1,2", r);
test().then((r) => console.log(r));
;__ce.end(undefined, $DONE);

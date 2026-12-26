/*---
description: njs async_many_call.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js, t262-compareArray.js]
flags: [noStrict, async]
---*/

async function test(name) {
    let k1, k2;

    switch (name) {
        case "First":
            k1 = await Promise.resolve("SUN");
            k2 = await Promise.resolve("MOON");
            break;

        case "Second":
            k1 = await Promise.resolve("CAT");
            k2 = await Promise.resolve("MOUSE");
            break;

        case "Third":
            k1 = await Promise.resolve("MAN");
            k2 = await Promise.resolve("WOMAN");
            break;

        default:
            break;
    }

    return `${name}: ${k1} ${k2}`;
};

Promise.all(['First', 'Second', 'Third'].map(v => test(v)))
.then(results => {
    assert.compareArray(results, ['First: SUN MOON','Second: CAT MOUSE','Third: MAN WOMAN']);
}).then($DONE, $DONE);

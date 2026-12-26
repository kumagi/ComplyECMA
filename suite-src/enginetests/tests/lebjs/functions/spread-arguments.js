/*---
description: lebjs functions/spread-arguments.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
let evens = [ 2, 4, 6, 8 ]
let odds = [ 1, 3, 5, 7 ]

const joinEight = (one, two, three, four, five, six, seven, eight) => {
    return "" + one + two + three + four + five + six + seven + eight;
}

const joinNine = (one, two, three, four, five, six, seven, eight, nine) => {
    return "" + one + two + three + four + five + six + seven + eight + nine;
}

Test.expect("13572468", joinEight(...odds, ...evens))
Test.expect("24681357", joinEight(...evens, ...odds))
Test.expect("135752468", joinNine(...odds, 5, ...evens))
Test.expect("513572468", joinNine(5, ...odds, ...evens))

;__ce.end(undefined);

/*---
description: echojs array35.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var stringArray = ["Blue", "Humpback", "Beluga"];
var numericStringArray = ["80", "9", "700"];
var numberArray = [40, 1, 5, 200];
var mixedNumericArray = ["80", "9", "700", 40, 1, 5, 200];

function compareNumbers(a, b) {
    return a - b;
}

// again, assumes a print function is defined
console.log("stringArray:", stringArray.join());
console.log("Sorted:", stringArray.sort().join());

console.log("numberArray:", numberArray.join());
console.log("Sorted without a compare function:", numberArray.sort().join());
console.log("Sorted with compareNumbers:", numberArray.sort(compareNumbers).join());

console.log("numericStringArray:", numericStringArray.join());
console.log("Sorted without a compare function:", numericStringArray.sort().join());
console.log("Sorted with compareNumbers:", numericStringArray.sort(compareNumbers).join());

console.log("mixedNumericArray:", mixedNumericArray.join());
console.log("Sorted without a compare function:", mixedNumericArray.sort().join());
console.log("Sorted with compareNumbers:", mixedNumericArray.sort(compareNumbers).join());

;__ce.end("stringArray: Blue,Humpback,Beluga\nSorted: Beluga,Blue,Humpback\nnumberArray: 40,1,5,200\nSorted without a compare function: 1,200,40,5\nSorted with compareNumbers: 1,5,40,200\nnumericStringArray: 80,9,700\nSorted without a compare function: 700,80,9\nSorted with compareNumbers: 9,80,700\nmixedNumericArray: 80,9,700,40,1,5,200\nSorted without a compare function: 1,200,40,5,700,80,9\nSorted with compareNumbers: 1,5,9,40,80,200,700\n");

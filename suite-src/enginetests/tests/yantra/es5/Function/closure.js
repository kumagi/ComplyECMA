/*---
description: yantra es5/Function/closure.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
let deck = {
    suits: ["hearts", "spades", "clubs", "diamonds"],
    cards: Array(52),
    createCardPicker: function () {
        return function () {
            let pickedCard = Math.floor(Math.random() * 52);
            let pickedSuit = Math.floor(pickedCard / 13);

            return { suit: this.suits[pickedSuit], card: pickedCard % 13 };
        };
    },
};

assert.throws(() => {
    let cardPicker = deck.createCardPicker();
    let pickedCard = cardPicker();
});

deck = {
    suits: ["hearts", "spades", "clubs", "diamonds"],
    cards: Array(52),
    createCardPicker: function () {
        return () => {
            let pickedCard = Math.floor(Math.random() * 52);
            let pickedSuit = Math.floor(pickedCard / 13);

            return { suit: this.suits[pickedSuit], card: pickedCard % 13 };
        };
    },
};

let cardPicker = deck.createCardPicker();
let pickedCard = cardPicker();
// This test is no longer required as sometimes it comes 0
//assert(pickedCard.card);
//assert(pickedCard.suit);

assert.match(pickedCard.card + " of " + pickedCard.suit, /\d+\sof\s\w+/i);


;__ce.end(undefined);

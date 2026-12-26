/*---
description: njs unit::Object_setPrototypeOf_6
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkEval(Object.getOwnPropertyNames(Array.isArray), "length,name");
});

testCase(2, function () {
var not_arr_ind_1st = 0xFFFFFFFF, not_arr_ind_2nd = not_arr_ind_1st + 1,arr_ind_last =  not_arr_ind_1st - 1, arr_ind_pre_last = not_arr_ind_1st - 2;var o = {};o[not_arr_ind_2nd] = 'not_arr_ind_2nd';o[not_arr_ind_1st] = 'not_arr_ind_1st';o[arr_ind_pre_last] = 'arr_ind_pre_last';o[arr_ind_last] = 'arr_ind_last';checkEval(Object.entries(o), "4294967293,arr_ind_pre_last,4294967294,arr_ind_last,4294967296,not_arr_ind_2nd,4294967295,not_arr_ind_1st");
});

;__ce.end(undefined);

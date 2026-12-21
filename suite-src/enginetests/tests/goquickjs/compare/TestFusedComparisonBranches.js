/*---
description: go-quickjs TestFusedComparisonBranches
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("if (1 < 2) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(1, function () {
checkEval((function () { while (1 < 2) { return "yes" } return "no" })(), "yes");
});

testCase(2, function () {
checkEval((function () { for (; 1 < 2; ) { return "yes" } return "no" })(), "yes");
});

testCase(3, function () {
checkEval((1 < 2) ? "yes" : "no", "yes");
});

testCase(4, function () {
checkEval((function () { do { if (1 < 2) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(5, function () {
checkEval((0, eval)("if (2 < 1) { \"yes\" } else { \"no\" }"), "no");
});

testCase(6, function () {
checkEval((function () { while (2 < 1) { return "yes" } return "no" })(), "no");
});

testCase(7, function () {
checkEval((function () { for (; 2 < 1; ) { return "yes" } return "no" })(), "no");
});

testCase(8, function () {
checkEval((2 < 1) ? "yes" : "no", "no");
});

testCase(9, function () {
checkEval((function () { do { if (2 < 1) return "yes"; return "no" } while (false) })(), "no");
});

testCase(10, function () {
checkEval((0, eval)("if (1 <= 1) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(11, function () {
checkEval((function () { while (1 <= 1) { return "yes" } return "no" })(), "yes");
});

testCase(12, function () {
checkEval((function () { for (; 1 <= 1; ) { return "yes" } return "no" })(), "yes");
});

testCase(13, function () {
checkEval((1 <= 1) ? "yes" : "no", "yes");
});

testCase(14, function () {
checkEval((function () { do { if (1 <= 1) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(15, function () {
checkEval((0, eval)("if (2 >= 3) { \"yes\" } else { \"no\" }"), "no");
});

testCase(16, function () {
checkEval((function () { while (2 >= 3) { return "yes" } return "no" })(), "no");
});

testCase(17, function () {
checkEval((function () { for (; 2 >= 3; ) { return "yes" } return "no" })(), "no");
});

testCase(18, function () {
checkEval((2 >= 3) ? "yes" : "no", "no");
});

testCase(19, function () {
checkEval((function () { do { if (2 >= 3) return "yes"; return "no" } while (false) })(), "no");
});

testCase(20, function () {
checkEval((0, eval)("if (3 > 2) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(21, function () {
checkEval((function () { while (3 > 2) { return "yes" } return "no" })(), "yes");
});

testCase(22, function () {
checkEval((function () { for (; 3 > 2; ) { return "yes" } return "no" })(), "yes");
});

testCase(23, function () {
checkEval((3 > 2) ? "yes" : "no", "yes");
});

testCase(24, function () {
checkEval((function () { do { if (3 > 2) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(25, function () {
checkEval((0, eval)("if (-0 < 0) { \"yes\" } else { \"no\" }"), "no");
});

testCase(26, function () {
checkEval((function () { while (-0 < 0) { return "yes" } return "no" })(), "no");
});

testCase(27, function () {
checkEval((function () { for (; -0 < 0; ) { return "yes" } return "no" })(), "no");
});

testCase(28, function () {
checkEval((-0 < 0) ? "yes" : "no", "no");
});

testCase(29, function () {
checkEval((function () { do { if (-0 < 0) return "yes"; return "no" } while (false) })(), "no");
});

testCase(30, function () {
checkEval((0, eval)("if (0 <= -0) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(31, function () {
checkEval((function () { while (0 <= -0) { return "yes" } return "no" })(), "yes");
});

testCase(32, function () {
checkEval((function () { for (; 0 <= -0; ) { return "yes" } return "no" })(), "yes");
});

testCase(33, function () {
checkEval((0 <= -0) ? "yes" : "no", "yes");
});

testCase(34, function () {
checkEval((function () { do { if (0 <= -0) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(35, function () {
checkEval((0, eval)("if (NaN < 1) { \"yes\" } else { \"no\" }"), "no");
});

testCase(36, function () {
checkEval((function () { while (NaN < 1) { return "yes" } return "no" })(), "no");
});

testCase(37, function () {
checkEval((function () { for (; NaN < 1; ) { return "yes" } return "no" })(), "no");
});

testCase(38, function () {
checkEval((NaN < 1) ? "yes" : "no", "no");
});

testCase(39, function () {
checkEval((function () { do { if (NaN < 1) return "yes"; return "no" } while (false) })(), "no");
});

testCase(40, function () {
checkEval((0, eval)("if (NaN > 1) { \"yes\" } else { \"no\" }"), "no");
});

testCase(41, function () {
checkEval((function () { while (NaN > 1) { return "yes" } return "no" })(), "no");
});

testCase(42, function () {
checkEval((function () { for (; NaN > 1; ) { return "yes" } return "no" })(), "no");
});

testCase(43, function () {
checkEval((NaN > 1) ? "yes" : "no", "no");
});

testCase(44, function () {
checkEval((function () { do { if (NaN > 1) return "yes"; return "no" } while (false) })(), "no");
});

testCase(45, function () {
checkEval((0, eval)("if (NaN <= NaN) { \"yes\" } else { \"no\" }"), "no");
});

testCase(46, function () {
checkEval((function () { while (NaN <= NaN) { return "yes" } return "no" })(), "no");
});

testCase(47, function () {
checkEval((function () { for (; NaN <= NaN; ) { return "yes" } return "no" })(), "no");
});

testCase(48, function () {
checkEval((NaN <= NaN) ? "yes" : "no", "no");
});

testCase(49, function () {
checkEval((function () { do { if (NaN <= NaN) return "yes"; return "no" } while (false) })(), "no");
});

testCase(50, function () {
checkEval((0, eval)("if (NaN >= NaN) { \"yes\" } else { \"no\" }"), "no");
});

testCase(51, function () {
checkEval((function () { while (NaN >= NaN) { return "yes" } return "no" })(), "no");
});

testCase(52, function () {
checkEval((function () { for (; NaN >= NaN; ) { return "yes" } return "no" })(), "no");
});

testCase(53, function () {
checkEval((NaN >= NaN) ? "yes" : "no", "no");
});

testCase(54, function () {
checkEval((function () { do { if (NaN >= NaN) return "yes"; return "no" } while (false) })(), "no");
});

testCase(55, function () {
checkEval((0, eval)("if (NaN == NaN) { \"yes\" } else { \"no\" }"), "no");
});

testCase(56, function () {
checkEval((function () { while (NaN == NaN) { return "yes" } return "no" })(), "no");
});

testCase(57, function () {
checkEval((function () { for (; NaN == NaN; ) { return "yes" } return "no" })(), "no");
});

testCase(58, function () {
checkEval((NaN == NaN) ? "yes" : "no", "no");
});

testCase(59, function () {
checkEval((function () { do { if (NaN == NaN) return "yes"; return "no" } while (false) })(), "no");
});

testCase(60, function () {
checkEval((0, eval)("if (NaN != NaN) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(61, function () {
checkEval((function () { while (NaN != NaN) { return "yes" } return "no" })(), "yes");
});

testCase(62, function () {
checkEval((function () { for (; NaN != NaN; ) { return "yes" } return "no" })(), "yes");
});

testCase(63, function () {
checkEval((NaN != NaN) ? "yes" : "no", "yes");
});

testCase(64, function () {
checkEval((function () { do { if (NaN != NaN) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(65, function () {
checkEval((0, eval)("if (Infinity > 1e308) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(66, function () {
checkEval((function () { while (Infinity > 1e308) { return "yes" } return "no" })(), "yes");
});

testCase(67, function () {
checkEval((function () { for (; Infinity > 1e308; ) { return "yes" } return "no" })(), "yes");
});

testCase(68, function () {
checkEval((Infinity > 1e308) ? "yes" : "no", "yes");
});

testCase(69, function () {
checkEval((function () { do { if (Infinity > 1e308) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(70, function () {
checkEval((0, eval)("if (-Infinity < -1e308) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(71, function () {
checkEval((function () { while (-Infinity < -1e308) { return "yes" } return "no" })(), "yes");
});

testCase(72, function () {
checkEval((function () { for (; -Infinity < -1e308; ) { return "yes" } return "no" })(), "yes");
});

testCase(73, function () {
checkEval((-Infinity < -1e308) ? "yes" : "no", "yes");
});

testCase(74, function () {
checkEval((function () { do { if (-Infinity < -1e308) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(75, function () {
checkEval((0, eval)("if (\"a\" < \"b\") { \"yes\" } else { \"no\" }"), "yes");
});

testCase(76, function () {
checkEval((function () { while ("a" < "b") { return "yes" } return "no" })(), "yes");
});

testCase(77, function () {
checkEval((function () { for (; "a" < "b"; ) { return "yes" } return "no" })(), "yes");
});

testCase(78, function () {
checkEval(("a" < "b") ? "yes" : "no", "yes");
});

testCase(79, function () {
checkEval((function () { do { if ("a" < "b") return "yes"; return "no" } while (false) })(), "yes");
});

testCase(80, function () {
checkEval((0, eval)("if (\"10\" < \"9\") { \"yes\" } else { \"no\" }"), "yes");
});

testCase(81, function () {
checkEval((function () { while ("10" < "9") { return "yes" } return "no" })(), "yes");
});

testCase(82, function () {
checkEval((function () { for (; "10" < "9"; ) { return "yes" } return "no" })(), "yes");
});

testCase(83, function () {
checkEval(("10" < "9") ? "yes" : "no", "yes");
});

testCase(84, function () {
checkEval((function () { do { if ("10" < "9") return "yes"; return "no" } while (false) })(), "yes");
});

testCase(85, function () {
checkEval((0, eval)("if (\"10\" < 9) { \"yes\" } else { \"no\" }"), "no");
});

testCase(86, function () {
checkEval((function () { while ("10" < 9) { return "yes" } return "no" })(), "no");
});

testCase(87, function () {
checkEval((function () { for (; "10" < 9; ) { return "yes" } return "no" })(), "no");
});

testCase(88, function () {
checkEval(("10" < 9) ? "yes" : "no", "no");
});

testCase(89, function () {
checkEval((function () { do { if ("10" < 9) return "yes"; return "no" } while (false) })(), "no");
});

testCase(90, function () {
checkEval((0, eval)("if (\"abc\" >= \"abc\") { \"yes\" } else { \"no\" }"), "yes");
});

testCase(91, function () {
checkEval((function () { while ("abc" >= "abc") { return "yes" } return "no" })(), "yes");
});

testCase(92, function () {
checkEval((function () { for (; "abc" >= "abc"; ) { return "yes" } return "no" })(), "yes");
});

testCase(93, function () {
checkEval(("abc" >= "abc") ? "yes" : "no", "yes");
});

testCase(94, function () {
checkEval((function () { do { if ("abc" >= "abc") return "yes"; return "no" } while (false) })(), "yes");
});

testCase(95, function () {
checkEval((0, eval)("if (\"\\uD800\" < \"￿\") { \"yes\" } else { \"no\" }"), "yes");
});

testCase(96, function () {
checkEval((function () { while ("\uD800" < "￿") { return "yes" } return "no" })(), "yes");
});

testCase(97, function () {
checkEval((function () { for (; "\uD800" < "￿"; ) { return "yes" } return "no" })(), "yes");
});

testCase(98, function () {
checkEval(("\uD800" < "￿") ? "yes" : "no", "yes");
});

testCase(99, function () {
checkEval((function () { do { if ("\uD800" < "￿") return "yes"; return "no" } while (false) })(), "yes");
});

testCase(100, function () {
checkEval((0, eval)("if (null <= 0) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(101, function () {
checkEval((function () { while (null <= 0) { return "yes" } return "no" })(), "yes");
});

testCase(102, function () {
checkEval((function () { for (; null <= 0; ) { return "yes" } return "no" })(), "yes");
});

testCase(103, function () {
checkEval((null <= 0) ? "yes" : "no", "yes");
});

testCase(104, function () {
checkEval((function () { do { if (null <= 0) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(105, function () {
checkEval((0, eval)("if (undefined < 1) { \"yes\" } else { \"no\" }"), "no");
});

testCase(106, function () {
checkEval((function () { while (undefined < 1) { return "yes" } return "no" })(), "no");
});

testCase(107, function () {
checkEval((function () { for (; undefined < 1; ) { return "yes" } return "no" })(), "no");
});

testCase(108, function () {
checkEval((undefined < 1) ? "yes" : "no", "no");
});

testCase(109, function () {
checkEval((function () { do { if (undefined < 1) return "yes"; return "no" } while (false) })(), "no");
});

testCase(110, function () {
checkEval((0, eval)("if (undefined >= undefined) { \"yes\" } else { \"no\" }"), "no");
});

testCase(111, function () {
checkEval((function () { while (undefined >= undefined) { return "yes" } return "no" })(), "no");
});

testCase(112, function () {
checkEval((function () { for (; undefined >= undefined; ) { return "yes" } return "no" })(), "no");
});

testCase(113, function () {
checkEval((undefined >= undefined) ? "yes" : "no", "no");
});

testCase(114, function () {
checkEval((function () { do { if (undefined >= undefined) return "yes"; return "no" } while (false) })(), "no");
});

testCase(115, function () {
checkEval((0, eval)("if (true > 0) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(116, function () {
checkEval((function () { while (true > 0) { return "yes" } return "no" })(), "yes");
});

testCase(117, function () {
checkEval((function () { for (; true > 0; ) { return "yes" } return "no" })(), "yes");
});

testCase(118, function () {
checkEval((true > 0) ? "yes" : "no", "yes");
});

testCase(119, function () {
checkEval((function () { do { if (true > 0) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(120, function () {
checkEval((0, eval)("if ([] < 1) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(121, function () {
checkEval((function () { while ([] < 1) { return "yes" } return "no" })(), "yes");
});

testCase(122, function () {
checkEval((function () { for (; [] < 1; ) { return "yes" } return "no" })(), "yes");
});

testCase(123, function () {
checkEval(([] < 1) ? "yes" : "no", "yes");
});

testCase(124, function () {
checkEval((function () { do { if ([] < 1) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(125, function () {
checkEval((0, eval)("if ([2] > [1]) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(126, function () {
checkEval((function () { while ([2] > [1]) { return "yes" } return "no" })(), "yes");
});

testCase(127, function () {
checkEval((function () { for (; [2] > [1]; ) { return "yes" } return "no" })(), "yes");
});

testCase(128, function () {
checkEval(([2] > [1]) ? "yes" : "no", "yes");
});

testCase(129, function () {
checkEval((function () { do { if ([2] > [1]) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(130, function () {
checkEval((0, eval)("if (({}) < 1) { \"yes\" } else { \"no\" }"), "no");
});

testCase(131, function () {
checkEval((function () { while (({}) < 1) { return "yes" } return "no" })(), "no");
});

testCase(132, function () {
checkEval((function () { for (; ({}) < 1; ) { return "yes" } return "no" })(), "no");
});

testCase(133, function () {
checkEval((({}) < 1) ? "yes" : "no", "no");
});

testCase(134, function () {
checkEval((function () { do { if (({}) < 1) return "yes"; return "no" } while (false) })(), "no");
});

testCase(135, function () {
checkEval((0, eval)("if (1n < 2) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(136, function () {
checkEval((function () { while (1n < 2) { return "yes" } return "no" })(), "yes");
});

testCase(137, function () {
checkEval((function () { for (; 1n < 2; ) { return "yes" } return "no" })(), "yes");
});

testCase(138, function () {
checkEval((1n < 2) ? "yes" : "no", "yes");
});

testCase(139, function () {
checkEval((function () { do { if (1n < 2) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(140, function () {
checkEval((0, eval)("if (2n > 3n) { \"yes\" } else { \"no\" }"), "no");
});

testCase(141, function () {
checkEval((function () { while (2n > 3n) { return "yes" } return "no" })(), "no");
});

testCase(142, function () {
checkEval((function () { for (; 2n > 3n; ) { return "yes" } return "no" })(), "no");
});

testCase(143, function () {
checkEval((2n > 3n) ? "yes" : "no", "no");
});

testCase(144, function () {
checkEval((function () { do { if (2n > 3n) return "yes"; return "no" } while (false) })(), "no");
});

testCase(145, function () {
checkEval((0, eval)("if (1n == 1) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(146, function () {
checkEval((function () { while (1n == 1) { return "yes" } return "no" })(), "yes");
});

testCase(147, function () {
checkEval((function () { for (; 1n == 1; ) { return "yes" } return "no" })(), "yes");
});

testCase(148, function () {
checkEval((1n == 1) ? "yes" : "no", "yes");
});

testCase(149, function () {
checkEval((function () { do { if (1n == 1) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(150, function () {
checkEval((0, eval)("if (1n === 1) { \"yes\" } else { \"no\" }"), "no");
});

testCase(151, function () {
checkEval((function () { while (1n === 1) { return "yes" } return "no" })(), "no");
});

testCase(152, function () {
checkEval((function () { for (; 1n === 1; ) { return "yes" } return "no" })(), "no");
});

testCase(153, function () {
checkEval((1n === 1) ? "yes" : "no", "no");
});

testCase(154, function () {
checkEval((function () { do { if (1n === 1) return "yes"; return "no" } while (false) })(), "no");
});

testCase(155, function () {
checkEval((0, eval)("if (1 == \"1\") { \"yes\" } else { \"no\" }"), "yes");
});

testCase(156, function () {
checkEval((function () { while (1 == "1") { return "yes" } return "no" })(), "yes");
});

testCase(157, function () {
checkEval((function () { for (; 1 == "1"; ) { return "yes" } return "no" })(), "yes");
});

testCase(158, function () {
checkEval((1 == "1") ? "yes" : "no", "yes");
});

testCase(159, function () {
checkEval((function () { do { if (1 == "1") return "yes"; return "no" } while (false) })(), "yes");
});

testCase(160, function () {
checkEval((0, eval)("if (1 === \"1\") { \"yes\" } else { \"no\" }"), "no");
});

testCase(161, function () {
checkEval((function () { while (1 === "1") { return "yes" } return "no" })(), "no");
});

testCase(162, function () {
checkEval((function () { for (; 1 === "1"; ) { return "yes" } return "no" })(), "no");
});

testCase(163, function () {
checkEval((1 === "1") ? "yes" : "no", "no");
});

testCase(164, function () {
checkEval((function () { do { if (1 === "1") return "yes"; return "no" } while (false) })(), "no");
});

testCase(165, function () {
checkEval((0, eval)("if (null == undefined) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(166, function () {
checkEval((function () { while (null == undefined) { return "yes" } return "no" })(), "yes");
});

testCase(167, function () {
checkEval((function () { for (; null == undefined; ) { return "yes" } return "no" })(), "yes");
});

testCase(168, function () {
checkEval((null == undefined) ? "yes" : "no", "yes");
});

testCase(169, function () {
checkEval((function () { do { if (null == undefined) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(170, function () {
checkEval((0, eval)("if (null === undefined) { \"yes\" } else { \"no\" }"), "no");
});

testCase(171, function () {
checkEval((function () { while (null === undefined) { return "yes" } return "no" })(), "no");
});

testCase(172, function () {
checkEval((function () { for (; null === undefined; ) { return "yes" } return "no" })(), "no");
});

testCase(173, function () {
checkEval((null === undefined) ? "yes" : "no", "no");
});

testCase(174, function () {
checkEval((function () { do { if (null === undefined) return "yes"; return "no" } while (false) })(), "no");
});

testCase(175, function () {
checkEval((0, eval)("if (null != 0) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(176, function () {
checkEval((function () { while (null != 0) { return "yes" } return "no" })(), "yes");
});

testCase(177, function () {
checkEval((function () { for (; null != 0; ) { return "yes" } return "no" })(), "yes");
});

testCase(178, function () {
checkEval((null != 0) ? "yes" : "no", "yes");
});

testCase(179, function () {
checkEval((function () { do { if (null != 0) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(180, function () {
checkEval((0, eval)("if (\"\" == 0) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(181, function () {
checkEval((function () { while ("" == 0) { return "yes" } return "no" })(), "yes");
});

testCase(182, function () {
checkEval((function () { for (; "" == 0; ) { return "yes" } return "no" })(), "yes");
});

testCase(183, function () {
checkEval(("" == 0) ? "yes" : "no", "yes");
});

testCase(184, function () {
checkEval((function () { do { if ("" == 0) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(185, function () {
checkEval((0, eval)("if (\"\" !== 0) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(186, function () {
checkEval((function () { while ("" !== 0) { return "yes" } return "no" })(), "yes");
});

testCase(187, function () {
checkEval((function () { for (; "" !== 0; ) { return "yes" } return "no" })(), "yes");
});

testCase(188, function () {
checkEval(("" !== 0) ? "yes" : "no", "yes");
});

testCase(189, function () {
checkEval((function () { do { if ("" !== 0) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(190, function () {
checkEval((0, eval)("if (Symbol.iterator === Symbol.iterator) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(191, function () {
checkEval((function () { while (Symbol.iterator === Symbol.iterator) { return "yes" } return "no" })(), "yes");
});

testCase(192, function () {
checkEval((function () { for (; Symbol.iterator === Symbol.iterator; ) { return "yes" } return "no" })(), "yes");
});

testCase(193, function () {
checkEval((Symbol.iterator === Symbol.iterator) ? "yes" : "no", "yes");
});

testCase(194, function () {
checkEval((function () { do { if (Symbol.iterator === Symbol.iterator) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(195, function () {
checkEval((0, eval)("if (Symbol() === Symbol()) { \"yes\" } else { \"no\" }"), "no");
});

testCase(196, function () {
checkEval((function () { while (Symbol() === Symbol()) { return "yes" } return "no" })(), "no");
});

testCase(197, function () {
checkEval((function () { for (; Symbol() === Symbol(); ) { return "yes" } return "no" })(), "no");
});

testCase(198, function () {
checkEval((Symbol() === Symbol()) ? "yes" : "no", "no");
});

testCase(199, function () {
checkEval((function () { do { if (Symbol() === Symbol()) return "yes"; return "no" } while (false) })(), "no");
});

testCase(200, function () {
checkEval((0, eval)("if (({valueOf() { return 5 }}) < 6) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(201, function () {
checkEval((function () { while (({valueOf() { return 5 }}) < 6) { return "yes" } return "no" })(), "yes");
});

testCase(202, function () {
checkEval((function () { for (; ({valueOf() { return 5 }}) < 6; ) { return "yes" } return "no" })(), "yes");
});

testCase(203, function () {
checkEval((({valueOf() { return 5 }}) < 6) ? "yes" : "no", "yes");
});

testCase(204, function () {
checkEval((function () { do { if (({valueOf() { return 5 }}) < 6) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(205, function () {
checkEval((0, eval)("if (({valueOf() { return 5 }}) == 5) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(206, function () {
checkEval((function () { while (({valueOf() { return 5 }}) == 5) { return "yes" } return "no" })(), "yes");
});

testCase(207, function () {
checkEval((function () { for (; ({valueOf() { return 5 }}) == 5; ) { return "yes" } return "no" })(), "yes");
});

testCase(208, function () {
checkEval((({valueOf() { return 5 }}) == 5) ? "yes" : "no", "yes");
});

testCase(209, function () {
checkEval((function () { do { if (({valueOf() { return 5 }}) == 5) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(210, function () {
checkEval((0, eval)("if (\"a\" in {a: 1}) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(211, function () {
checkEval((function () { while ("a" in {a: 1}) { return "yes" } return "no" })(), "yes");
});

testCase(212, function () {
checkEval((function () { for (; "a" in {a: 1}; ) { return "yes" } return "no" })(), "yes");
});

testCase(213, function () {
checkEval(("a" in {a: 1}) ? "yes" : "no", "yes");
});

testCase(214, function () {
checkEval((function () { do { if ("a" in {a: 1}) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(215, function () {
checkEval((0, eval)("if ([] instanceof Array) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(216, function () {
checkEval((function () { while ([] instanceof Array) { return "yes" } return "no" })(), "yes");
});

testCase(217, function () {
checkEval((function () { for (; [] instanceof Array; ) { return "yes" } return "no" })(), "yes");
});

testCase(218, function () {
checkEval(([] instanceof Array) ? "yes" : "no", "yes");
});

testCase(219, function () {
checkEval((function () { do { if ([] instanceof Array) return "yes"; return "no" } while (false) })(), "yes");
});

testCase(220, function () {
checkEval((0, eval)("if (!(1 < 2) === false) { \"yes\" } else { \"no\" }"), "yes");
});

testCase(221, function () {
checkEval((function () { while (!(1 < 2) === false) { return "yes" } return "no" })(), "yes");
});

testCase(222, function () {
checkEval((function () { for (; !(1 < 2) === false; ) { return "yes" } return "no" })(), "yes");
});

testCase(223, function () {
checkEval((!(1 < 2) === false) ? "yes" : "no", "yes");
});

testCase(224, function () {
checkEval((function () { do { if (!(1 < 2) === false) return "yes"; return "no" } while (false) })(), "yes");
});

;__ce.end(undefined);

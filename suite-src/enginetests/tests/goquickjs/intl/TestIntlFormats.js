/*---
description: go-quickjs TestIntlFormats
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(new Intl.NumberFormat("en").format(1234567.891), "1,234,567.891");
});

testCase(1, function () {
checkEval(new Intl.NumberFormat("de").format(1234567.891), "1.234.567,891");
});

testCase(2, function () {
checkEval(new Intl.NumberFormat("en-IN").format(12345678), "1,23,45,678");
});

testCase(3, function () {
checkEval(new Intl.NumberFormat("es").format(1234), "1234");
});

testCase(4, function () {
checkEval(new Intl.NumberFormat("ar-EG").format(1234.5), "١٬٢٣٤٫٥");
});

testCase(5, function () {
checkEval(new Intl.NumberFormat("en", {style: "currency", currency: "USD"}).format(9.5), "$9.50");
});

testCase(6, function () {
checkEval(new Intl.NumberFormat("de", {style: "currency", currency: "EUR"}).format(9.5), "9,50 €");
});

testCase(8, function () {
checkEval(new Intl.NumberFormat("en", {style: "currency", currency: "USD"}).format(-1), "-$1.00");
});

testCase(9, function () {
checkEval(new Intl.NumberFormat("ko-KR", {style: "unit", unit: "kilometer-per-hour",
		    unitDisplay: "long"}).formatToParts(-987)
		    .map(p => p.type + "=" + p.value).join("|"), "unit=시속|literal= |minusSign=-|integer=987|unit=킬로미터");
});

testCase(10, function () {
checkEval(new Intl.NumberFormat("en-US", {style: "currency", currency: "USD",
		    signDisplay: "always"}).formatRange(2.9, 3.1), "+$2.90–3.10");
});

testCase(11, function () {
checkEval(new Intl.NumberFormat("pt-PT", {style: "currency", currency: "EUR",
		    maximumFractionDigits: 0}).formatRange(3, 5), "3 - 5 €");
});

testCase(12, function () {
checkEval(new Intl.NumberFormat("en", {notation: "compact"}).format(1234567), "1.2M");
});

testCase(13, function () {
checkEval(new Intl.NumberFormat("ja", {notation: "compact"}).format(12345678), "1235万");
});

testCase(14, function () {
checkEval(new Intl.NumberFormat("en-IN", {notation: "compact"}).format(12345678), "1.2Cr");
});

testCase(15, function () {
checkEval(new Intl.NumberFormat("de", {notation: "compact", compactDisplay: "long"}).format(2e6), "2 Millionen");
});

testCase(16, function () {
checkEval(new Intl.DateTimeFormat("en", {dateStyle: "full", timeZone: "UTC"})
		    .format(Date.UTC(2024, 0, 5)), "Friday, January 5, 2024");
});

testCase(17, function () {
checkEval(new Intl.DateTimeFormat("de", {dateStyle: "full", timeZone: "UTC"})
		    .format(Date.UTC(2024, 0, 5)), "Freitag, 5. Januar 2024");
});

testCase(18, function () {
checkEval(new Intl.DateTimeFormat("ja", {dateStyle: "long", timeZone: "UTC"})
		    .format(Date.UTC(2024, 0, 5)), "2024年1月5日");
});

testCase(20, function () {
checkEval(new Intl.DateTimeFormat("pl", {month: "long", day: "numeric", timeZone: "UTC"})
		    .format(Date.UTC(2024, 0, 5)), "5 stycznia");
});

testCase(21, function () {
checkEval(new Intl.DateTimeFormat("pl", {month: "long", timeZone: "UTC"})
		    .format(Date.UTC(2024, 0, 5)), "styczeń");
});

testCase(23, function () {
checkEval(new Intl.DateTimeFormat("th", {dateStyle: "long", timeZone: "UTC"})
		    .format(Date.UTC(2024, 0, 5)), "5 มกราคม 2567");
});

testCase(28, function () {
checkEval(new Intl.DateTimeFormat("ksh", {calendar: "buddhist", year: "numeric",
		    month: "numeric", timeZone: "UTC"}).format(Date.UTC(2024, 0, 5)), "2024-01");
});

testCase(31, function () {
checkEval(["sc", "ksh"].map(locale => new Intl.DateTimeFormat(locale)
		    .resolvedOptions().locale).join(","), "sc,ksh");
});

testCase(32, function () {
checkEval(new Intl.DateTimeFormat("en-u-ca-islamic-civil", {dateStyle: "long",
		    timeZone: "UTC"}).format(Date.UTC(2024, 0, 5)), "Jumada II 23, 1445 AH");
});

testCase(33, function () {
checkEval(new Intl.DateTimeFormat("en-u-ca-hebrew", {dateStyle: "long",
		    timeZone: "UTC"}).format(Date.UTC(2024, 0, 5)), "24 Tevet 5784");
});

testCase(34, function () {
checkEval(new Intl.DateTimeFormat("en-u-ca-hebrew", {dateStyle: "short",
		    timeZone: "UTC"}).format(Date.UTC(2024, 0, 5)), "24 Tevet 5784");
});

testCase(35, function () {
checkEval(new Intl.DateTimeFormat("be-u-ca-buddhist", {month: "long", day: "numeric",
		    timeZone: "UTC"}).format(Date.UTC(2024, 0, 5)), "5 студзеня");
});

testCase(40, function () {
checkEval(new Intl.DateTimeFormat("en-u-ca-chinese", {dateStyle: "full", timeZone: "UTC"})
		    .format(Date.UTC(2024, 0, 5)), "Friday, Eleventh Month 24, 2023(gui-mao)");
});

testCase(41, function () {
checkEval(new Intl.DateTimeFormat("ja-u-ca-japanese", {dateStyle: "long",
		    timeZone: "UTC"}).format(Date.UTC(2024, 0, 5)), "令和6年1月5日");
});

testCase(42, function () {
checkEval(new Intl.DateTimeFormat("fa-u-ca-persian", {dateStyle: "long",
		    timeZone: "UTC"}).format(Date.UTC(2024, 0, 5)), "۱۵ دی ۱۴۰۲");
});

testCase(43, function () {
checkEval(new Intl.DateTimeFormat("en-u-ca-coptic", {dateStyle: "long",
		    timeZone: "UTC"}).format(Date.UTC(2024, 0, 5)), "Kiahk 26, 1740 AM");
});

testCase(44, function () {
checkEval(new Intl.DateTimeFormat("en-u-ca-indian", {year: "numeric",
		    month: "long", day: "numeric", timeZone: "UTC"})
		    .format(Date.UTC(2024, 0, 5)), "Pausa 15, 1945 Śaka");
});

testCase(49, function () {
checkEval(new Intl.DateTimeFormat("ku-u-ca-indian", {dateStyle: "long", timeZone: "UTC"})
		    .format(Date.UTC(2024, 0, 5)), "Śaka 15ê Pausaa 1945an");
});

testCase(51, function () {
checkEval(new Intl.DateTimeFormat("en-u-ca-hebrew", {timeZone: "UTC"})
		    .resolvedOptions().calendar, "hebrew");
});

testCase(54, function () {
checkEval(String(new Intl.DateTimeFormat("pt", {year: "numeric", month: "long"})
		    .resolvedOptions().day), "undefined");
});

testCase(56, function () {
checkEval(new Intl.DateTimeFormat("en-u-hc-h23", {hourCycle: "h23"})
		    .resolvedOptions().locale, "en-u-hc-h23");
});

testCase(57, function () {
checkEval((() => {
		    const zones = Intl.supportedValuesOf("timeZone");
		    return zones.includes("UTC") && zones.includes("America/New_York") &&
		      zones.every((zone, i) => i === 0 || zones[i - 1] < zone);
		  })(), "true");
});

testCase(58, function () {
checkEval(new Intl.DateTimeFormat("ja", {hour: "numeric", hour12: true})
		    .resolvedOptions().hourCycle, "h11");
});

testCase(61, function () {
checkEval((() => {
		    const f = new Intl.DateTimeFormat("en", {calendar: "ethiopic",
		      era: "long", year: "numeric", timeZone: "UTC"});
		    return [-6000, 0, 2025].map(year => {
		      const date = new Date(0); date.setUTCFullYear(year, 5, 15);
		      return f.formatToParts(date).find(p => p.type === "era").value;
		    }).join(",");
		  })(), "AA,AA,AM");
});

testCase(62, function () {
checkEval(["chinese", "dangi"].map(calendar =>
		    new Intl.DateTimeFormat("en", {calendar, era: "long", year: "numeric"})
		      .formatToParts(Date.UTC(2025, 5, 15)).some(p => p.type === "era"))
		    .join(), "false,false");
});

testCase(63, function () {
checkEval(new Intl.DateTimeFormat("zh-u-ca-chinese", {year: "numeric"})
		    .formatToParts(Date.UTC(2024, 5, 1)).map(p => p.type + "=" + p.value).join(), "relatedYear=2024,yearName=甲辰,literal=年");
});

testCase(65, function () {
checkEval(["en","ru","pl","ar","cy"].map(l =>
		    [0,1,2,5,21].map(n => new Intl.PluralRules(l).select(n)).join(",")).join(" | "), "other,one,other,other,other | many,one,few,many,one | many,one,few,many,many | zero,one,two,few,many | zero,one,two,other,other");
});

testCase(66, function () {
checkEval(new Intl.PluralRules("en", {type: "ordinal"}).select(22), "two");
});

testCase(68, function () {
checkEval(new Intl.ListFormat("en").format(["a", "b", "c"]), "a, b, and c");
});

testCase(69, function () {
checkEval(new Intl.ListFormat("de").format(["a", "b", "c"]), "a, b und c");
});

testCase(70, function () {
checkEval(new Intl.RelativeTimeFormat("en", {numeric: "auto"}).format(-1, "day"), "yesterday");
});

testCase(73, function () {
checkEval((1234.5).toLocaleString("de-DE"), "1.234,5");
});

testCase(74, function () {
checkEval((1234567890123456789012345678901234567890n).toLocaleString("en"), "1,234,567,890,123,456,789,012,345,678,901,234,567,890");
});

testCase(79, function () {
checkEval(JSON.stringify(Intl.DurationFormat.supportedLocalesOf(["en-US", "zxx"])), "[\"en-US\"]");
});

testCase(80, function () {
checkEval(new Date(Date.UTC(2024, 0, 5, 15, 4, 5)).toLocaleDateString("en", {timeZone: "UTC"}), "1/5/2024");
});

testCase(88, function () {
checkEval(new Intl.DateTimeFormat("en", {timeZone: "+00:00", timeZoneName: "short",
		    hour: "numeric"}).formatToParts(0).find(p => p.type === "timeZoneName").value, "GMT");
});

testCase(89, function () {
checkEval(new Intl.DateTimeFormat("af", {timeZone: "Africa/Abidjan",
		    timeZoneName: "short"}).formatToParts(Date.UTC(2024, 0, 15))
		    .find(p => p.type === "timeZoneName").value, "GMT+0");
});

testCase(91, function () {
checkEval(new Intl.DateTimeFormat("bs-Cyrl", {timeZone: "UTC",
		    timeZoneName: "longOffset"}).formatToParts(0)
		    .find(p => p.type === "timeZoneName").value, "GMT+00:00");
});

testCase(97, function () {
checkEval(new Intl.DateTimeFormat("de", {timeZone: "America/New_York",
		    timeZoneName: "longGeneric"}).formatToParts(Date.UTC(2025, 0, 15))
		    .find(p => p.type === "timeZoneName").value, "Nordamerikanische Ostküstenzeit");
});

testCase(98, function () {
checkEval(new Intl.DateTimeFormat("en", {timeZone: "Asia/Almaty",
		    timeZoneName: "longGeneric"}).formatToParts(Date.UTC(2025, 0, 15))
		    .find(p => p.type === "timeZoneName").value, "Kazakhstan Time");
});

testCase(103, function () {
checkEval(new Intl.DateTimeFormat("en", {timeZone: "Pacific/Chatham", timeStyle: "short",
		    hour12: false}).format(Date.UTC(2024, 6, 20, 0, 0)), "12:45");
});

testCase(105, function () {
checkEval(new Intl.DateTimeFormat("en", {timeZone: "america/new_york"}).resolvedOptions().timeZone, "America/New_York");
});

testCase(106, function () {
checkEval((0, eval)("try { new Intl.DateTimeFormat(\"en\", {timeZone: \"Mars/Olympus\"}) }\n\t\t  catch (e) { e.constructor.name }"), "RangeError");
});

testCase(107, function () {
checkEval(["z", "ä", "a", "ö"].sort(new Intl.Collator("sv").compare).join(), "a,z,ä,ö");
});

testCase(108, function () {
checkEval(["z", "ä", "a", "ö"].sort(new Intl.Collator("de").compare).join(), "a,ä,ö,z");
});

testCase(109, function () {
checkEval(["chleba", "cukr", "hora"].sort(new Intl.Collator("cs").compare).join(), "cukr,hora,chleba");
});

testCase(110, function () {
checkEval(["chleba", "cukr", "hora"].sort(new Intl.Collator("en").compare).join(), "chleba,cukr,hora");
});

testCase(111, function () {
checkEval(["aardvark", "zebra", "ångström"].sort(new Intl.Collator("da").compare).join(), "zebra,ångström,aardvark");
});

testCase(112, function () {
checkEval(["œuvre", "Öl", "ovum"].sort(new Intl.Collator("en").compare).join(), "œuvre,Öl,ovum");
});

testCase(113, function () {
checkEval(new Intl.Collator("en").compare("résumé", "resumes"), "-1");
});

testCase(114, function () {
checkEval(["file10", "file9", "file1"].sort(new Intl.Collator("en", {numeric: true}).compare).join(), "file1,file9,file10");
});

testCase(115, function () {
checkEval("résumé".localeCompare("resume", "en", {sensitivity: "base"}), "0");
});

testCase(116, function () {
checkEval(new Intl.Collator("de", {usage: "search", sensitivity: "case"})
		    .compare("Aã", "Aa"), "0");
});

testCase(117, function () {
checkEval(["AE", "Ä"].sort(new Intl.Collator("de", {usage: "search"}).compare).join(), "AE,Ä");
});

testCase(118, function () {
checkEval(new Intl.Collator("de-u-co-phonebk", {collation: "eor"})
		    .resolvedOptions().collation, "eor");
});

testCase(119, function () {
checkEval(["z", "ä"].sort(new Intl.Collator("sv", {collation: "eor"}).compare).join(), "ä,z");
});

testCase(120, function () {
checkEval(["一", "丁", "阿", "八", "中", "𠀀", "A", "α", "가", "あ"]
		    .sort(new Intl.Collator("zh").compare).join(" "), "阿 八 丁 一 中 \ud840\udc00 A α 가 あ");
});

testCase(121, function () {
checkEval(["一", "丁", "阿", "八", "中", "𠀀", "A", "α", "가", "あ"]
		    .sort(new Intl.Collator("zh-Hant").compare).join(" "), "一 丁 八 中 阿 \ud840\udc00 A α 가 あ");
});

testCase(122, function () {
checkEval(["一", "丁", "阿", "八", "中", "𠀀", "A", "α", "가", "あ"]
		    .sort(new Intl.Collator("ja").compare).join(" "), "A あ 阿 一 中 丁 八 \ud840\udc00 α 가");
});

testCase(123, function () {
checkEval(["一", "丁", "阿", "八", "中", "𠀀", "A", "α", "가", "あ"]
		    .sort(new Intl.Collator("ko").compare).join(" "), "가 阿 一 丁 中 八 \ud840\udc00 A α あ");
});

testCase(125, function () {
checkEval(["a", "ä", "â", "à", "ǎ", "á", "ā"]
		    .sort(new Intl.Collator("zh", {sensitivity: "accent"}).compare).join(""), "āáǎàaâä");
});

testCase(126, function () {
checkEval(["ürün", "uzun", "ışık", "iyi", "İstanbul", "izmir", "çay", "civciv", "şeker", "sen"]
		    .sort(new Intl.Collator("tr").compare).join("|"), "civciv|çay|ışık|İstanbul|iyi|izmir|sen|şeker|uzun|ürün");
});

testCase(127, function () {
checkEval(["base", "accent", "case", "variant"].map(sensitivity => {
		    const c = new Intl.Collator("tr", {sensitivity});
		    return [c.compare("I", "ı"), c.compare("I", "i"),
		      c.compare("İ", "i"), c.compare("ı", "i"), c.compare("İ", "I")].join("");
		  }).join("|"), "0-10-11|0-10-11|1-11-11|1-11-11");
});

testCase(128, function () {
checkEval(["file1", "file-1", "file 1"].sort(new Intl.Collator("th").compare).join("|"), "file1|file-1|file 1");
});

testCase(129, function () {
checkEval("a".localeCompare("b"), "-1");
});

testCase(130, function () {
checkEval(new Intl.DisplayNames("en", {type: "region"}).of("FR"), "France");
});

testCase(131, function () {
checkEval(new Intl.DisplayNames("en", {type: "language"}).of("de-AT"), "Austrian German");
});

testCase(132, function () {
checkEval(new Intl.DisplayNames("en", {type: "currency"}).of("EUR"), "Euro");
});

testCase(133, function () {
checkEval(new Intl.DisplayNames("fr", {type: "region"}).of("DE"), "Allemagne");
});

testCase(134, function () {
checkEval(new Intl.DisplayNames("en", {type: "region", fallback: "none"}).of("QQ"), "undefined");
});

testCase(135, function () {
checkEval(new Intl.DisplayNames("en", {type: "region"}).of("QQ"), "QQ");
});

testCase(136, function () {
checkEval(new Intl.NumberFormat("de-DE").resolvedOptions().locale, "de-DE");
});

testCase(137, function () {
checkEval(new Intl.NumberFormat("xx-YY").resolvedOptions().locale ===
		    new Intl.NumberFormat().resolvedOptions().locale, "true");
});

testCase(138, function () {
checkEval(Intl.NumberFormat.supportedLocalesOf(["de", "xx"]).join(), "de");
});

testCase(139, function () {
checkEval(Intl.getCanonicalLocales(["EN-us", "zh-hant-tw"]).join(), "en-US,zh-Hant-TW");
});

testCase(140, function () {
checkEval(Intl.getCanonicalLocales("hy-arevmda")[0], "hyw");
});

testCase(142, function () {
checkEval(["cnckg", "eire", "est", "gmt0", "uct", "zulu"].map(tz =>
		    Intl.getCanonicalLocales("und-u-tz-" + tz)[0]).join(), "und-u-tz-cnsha,und-u-tz-iedub,und-u-tz-papty,und-u-tz-gmt,und-u-tz-utc,und-u-tz-utc");
});

testCase(143, function () {
checkEval((0, eval)("try { Intl.getCanonicalLocales(\"de_de\") } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(144, function () {
checkEval([...new Intl.Segmenter("en").segment("e\u0301clair")].map(s => s.segment).join("|"), "é|c|l|a|i|r");
});

testCase(145, function () {
checkEval([...new Intl.Segmenter("en").segment("\u{1f468}\u200d\u{1f469}\u200d\u{1f467}")]
		    .length, "1");
});

testCase(146, function () {
checkEval("\u{1f468}\u200d\u{1f469}\u200d\u{1f467}".length, "8");
});

testCase(147, function () {
checkEval([...new Intl.Segmenter("en", {granularity: "word"}).segment("can't stop, won't stop")]
		    .filter(s => s.isWordLike).map(s => s.segment).join("|"), "can't|stop|won't|stop");
});

testCase(148, function () {
checkEval([...new Intl.Segmenter("en", {granularity: "word"}).segment("3.14 and 1,000")]
		    .map(s => s.segment).join("|"), "3.14| |and| |1,000");
});

testCase(149, function () {
checkEval([...new Intl.Segmenter("ja", {granularity: "word"})
		    .segment("日本語のテキストです")].map(s => s.segment).join("|"), "日本語|の|テキスト|です");
});

testCase(150, function () {
checkEval([...new Intl.Segmenter("en", {granularity: "sentence"})
		    .segment("It is 3.14 exactly. Yes!")].map(s => s.segment).join("|"), "It is 3.14 exactly. |Yes!");
});

testCase(151, function () {
checkEval(JSON.stringify(new Intl.Segmenter("en", {granularity: "word"})
		    .segment("hello world").containing(7)), "{\"segment\":\"world\",\"index\":6,\"input\":\"hello world\",\"isWordLike\":true}");
});

testCase(152, function () {
checkEval(new Intl.Segmenter("en", {granularity: "word"}).segment("hi").containing(9), "undefined");
});

testCase(153, function () {
checkEval(new Intl.Segmenter("en", {granularity: "sentence"}).resolvedOptions().granularity, "sentence");
});

testCase(154, function () {
checkEval(new Intl.DurationFormat("en").format({hours: 1, minutes: 46, seconds: 40}), "1 hr, 46 min, 40 sec");
});

testCase(155, function () {
checkEval(new Intl.DurationFormat("en", {style: "long"})
		    .format({years: 1, months: 2, days: 3}), "1 year, 2 months, 3 days");
});

testCase(156, function () {
checkEval(new Intl.DurationFormat("en", {style: "digital"})
		    .format({hours: 1, minutes: 46, seconds: 40}), "1:46:40");
});

testCase(157, function () {
checkEval(new Intl.DurationFormat("en", {style: "digital"})
		    .format({seconds: 1, milliseconds: 500}), "0:00:01.5");
});

testCase(159, function () {
checkEval(JSON.stringify(new Intl.NumberFormat("en", {style: "currency", currency: "EUR"})
		    .formatToParts(1234.5)), "[{\"type\":\"currency\",\"value\":\"€\"},{\"type\":\"integer\",\"value\":\"1\"},{\"type\":\"group\",\"value\":\",\"},{\"type\":\"integer\",\"value\":\"234\"},{\"type\":\"decimal\",\"value\":\".\"},{\"type\":\"fraction\",\"value\":\"50\"}]");
});

;__ce.end(undefined);

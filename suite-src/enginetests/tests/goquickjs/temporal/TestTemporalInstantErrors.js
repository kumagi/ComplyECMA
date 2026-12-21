/*---
description: go-quickjs TestTemporalInstantErrors
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
try { Temporal.Instant(0n) } catch (e) { e.name }
;
try { new Temporal.Instant(0) } catch (e) { e.name }
;
try { Temporal.Instant.from(0n) } catch (e) { e.name }
;
try { Temporal.Instant.from("not an instant") } catch (e) { e.name }
;
try { Temporal.Instant.fromEpochMilliseconds(1.5) } catch (e) { e.name }
;
try { Temporal.Instant.fromEpochNanoseconds(8640000000000000000001n) } catch (e) { e.name }
;
try { Temporal.Instant.prototype.toString.call({}) } catch (e) { e.name }
;
try { new Temporal.Instant(0n).toString({smallestUnit: "day"}) } catch (e) { e.name }
;
try { new Temporal.Instant(0n).toString({timeZone: "Mars/Olympus_Mons"}) } catch (e) { e.name }
;
try { new Temporal.Instant(0n).toZonedDateTimeISO() } catch (e) { e.name }
;
try { new Date(NaN).toTemporalInstant() } catch (e) { e.name }
;
try { Date.prototype.toTemporalInstant.call({}) } catch (e) { e.name }
;
checkEval((0, eval)("try { new Temporal.Instant(0n).valueOf() } catch (e) { e.name }"), "TypeError");

;__ce.end(undefined);

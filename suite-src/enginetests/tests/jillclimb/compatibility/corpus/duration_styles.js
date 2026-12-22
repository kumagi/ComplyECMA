/*---
description: jillclimb compatibility::corpus::duration_styles
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// Digital clocks mix numeric and two-digit units; the other styles name each unit.
const styles = ["short", "long", "narrow", "digital"];
const clocks = styles.map(style => new Intl.DurationFormat("en", {style}));
const original = clocks.map(clock => clock.format("PT1H2M3S"));
checkEval(original[3] === "1:02:03", "true");


;__ce.end(undefined);

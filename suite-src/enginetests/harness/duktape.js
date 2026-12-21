// Duktape compares printed output; host.js does the capturing.
function promiseNextTick(cb) { setTimeout(cb, 0); }

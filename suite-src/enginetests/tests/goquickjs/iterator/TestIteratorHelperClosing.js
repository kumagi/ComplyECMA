/*---
description: go-quickjs TestIteratorHelperClosing
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {

	  var closed = false;
	  function source() {
	    return {
	      i: 0,
	      next() { return {value: this.i++, done: false}; },
	      get return() { throw new TypeError("from return"); },
	      [Symbol.iterator]() { return this; },
	    };
	  }
	var it = source().map(x => x); it.next(); it.return();
});
});

testCase(1, function () {
checkThrows("TypeError", function () {

	  var closed = false;
	  function source() {
	    return {
	      i: 0,
	      next() { return {value: this.i++, done: false}; },
	      get return() { throw new TypeError("from return"); },
	      [Symbol.iterator]() { return this; },
	    };
	  }
	var it = source().filter(x => true); it.next(); it.return();
});
});

testCase(2, function () {
checkThrows("TypeError", function () {

	  var closed = false;
	  function source() {
	    return {
	      i: 0,
	      next() { return {value: this.i++, done: false}; },
	      get return() { throw new TypeError("from return"); },
	      [Symbol.iterator]() { return this; },
	    };
	  }
	var it = source().drop(0); it.next(); it.return();
});
});

testCase(3, function () {
checkThrows("TypeError", function () {

	  var closed = false;
	  function source() {
	    return {
	      i: 0,
	      next() { return {value: this.i++, done: false}; },
	      get return() { throw new TypeError("from return"); },
	      [Symbol.iterator]() { return this; },
	    };
	  }
	source().take(1).toArray();
});
});

testCase(4, function () {
checkThrows("TypeError", function () {

	  var closed = false;
	  function source() {
	    return {
	      i: 0,
	      next() { return {value: this.i++, done: false}; },
	      get return() { throw new TypeError("from return"); },
	      [Symbol.iterator]() { return this; },
	    };
	  }
	source().every(x => false);
});
});

testCase(5, function () {
checkThrows("TypeError", function () {

	  var closed = false;
	  function source() {
	    return {
	      i: 0,
	      next() { return {value: this.i++, done: false}; },
	      get return() { throw new TypeError("from return"); },
	      [Symbol.iterator]() { return this; },
	    };
	  }
	source().find(x => true);
});
});

testCase(6, function () {
checkThrows("TypeError", function () {

	  var closed = false;
	  function source() {
	    return {
	      i: 0,
	      next() { return {value: this.i++, done: false}; },
	      get return() { throw new TypeError("from return"); },
	      [Symbol.iterator]() { return this; },
	    };
	  }
	source().some(x => true);
});
});

testCase(7, function () {

		var closed = false;
		var it = {
		  next: () => ({done: false, value: 1}),
		  return() { closed = true; return {done: true}; },
		  [Symbol.iterator]() { return this; },
		};
		try {
		  Iterator.prototype.drop.call(it, {valueOf() { throw new Error("x"); }});
		} catch (e) {}
		checkEval(String(closed), "true");
	
});

;__ce.end(undefined);

'use strict';
const CliAgent = require('../cli-agent');

// v7 always exits 0 and prints the message without its class.
class V7Agent extends CliAgent {
  succeeded(exit, result) {
    return !exit.signal && exit.code === 0 && !/^(?:Exec|Parse) error/m.test(result.stderr || '');
  }

  parseError(stderr) {
    const m = /^(?:Exec|Parse) error \[[^\]]*\]:? ?"?([\s\S]*?)"?\s*(?:\n\s+at |$)/.exec((stderr || '').trim());
    const message = m ? m[1].split('\\n')[0] : (stderr || '').slice(0, 300);
    let name = 'Error';
    if (/syntax error/i.test(message)) name = 'SyntaxError';
    else if (/is not defined/.test(message)) name = 'ReferenceError';
    else if (/cannot read property|is not a function|not callable/.test(message)) name = 'TypeError';
    else if (/Test262|Expected/.test(message)) name = 'Test262Error';
    return { name, message, stack: [] };
  }
}

module.exports = V7Agent;

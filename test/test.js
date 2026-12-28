const clean = require('../index');
const assert = require('assert');
const fs = require('fs');
const path = require('path');

// var companies = fs.readFileSync('./companies.csv', 'utf8').split('\n').map(x=>x.split(';'));
// console.log('verifying ', companies.length, 'entries')
// var start = (new Date()).getTime();
// for(var i=0; i<1; i++)
//     for(var comp of companies ){
//         var clean2 = clean.clean2(comp[0], true, true, false, true);
//         var cleaned  = clean.clean(comp[0]);
//         if( cleaned != clean2 )
//             console.log(comp[0], '::', clean2, '=>', cleaned);
//     }
// console.log('done: ', (new Date()).getTime()-start, 'ms')

assert.strictEqual(clean.clean("J.P. Morgan Equities South Africa (Pty) Ltd."), "j.p. morgan equities south africa");
assert.strictEqual(clean.clean("AT&T"), "at&t");
assert.strictEqual(clean.clean("AT&T Canada Inc."), "at&t canada");
assert.strictEqual(clean.clean("D&S S.A."), "d&s");
assert.strictEqual(clean.clean("A & B Ltd."), "a b");

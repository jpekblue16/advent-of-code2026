import * as fs from 'fs';

const TESTING: boolean = true;
const fileName: string = TESTING ? 'test.txt' : 'input.txt';
const data = fs.readFileSync(fileName, 'utf-8');
const lines: string[] = data.split(/\r?\n/);

function doPart1() {
  for (var line of lines) {
    console.log(line);
  }
}

console.log('executing part 1');

doPart1();

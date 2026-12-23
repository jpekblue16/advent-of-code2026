import * as fs from 'fs';

const TESTING: boolean = true;
const fileName: string = TESTING ? 'test.txt' : 'input.txt';
const data = fs.readFileSync(fileName, 'utf-8');
const lines: string[] = data.split(/\r?\n/);

const COLORS: string = 'roygbv';

// returns the pattern repeated to at least maxLength
function createTestString(pattern: string, maxLength: number): string {
  // find number of repetitions needed to meet/exceed maxLength
  let repetitions: number = Math.ceil(maxLength / pattern.length);
  // return repeated pattern
  return pattern.repeat(repetitions);
}

// create regex from repeated string
// e.g. ?vr, length 4 => .vr.
//      o??v???y, length 10 => o..v...y..
function createRegex(baseString: string, maxLength: number): string {
  return baseString.replace('?', '.').padEnd(maxLength, '.');
}

// checks if the given pattern matches the code
function checkPattern(pattern: string, code: string): boolean {
  // repeat the pattern to make it at least as long as the code
  var testString = createTestString(pattern, code.length);
  // create the regex to see of the repeated pattern can be represented by the string
  var regexString = createRegex(code, pattern.length);

  if (testString.length != regexString.length) {
    throw 'test string length should match regex string length';
  }

  var regex = new RegExp(regexString);

  return regex.test(testString);
}

function getTestChars(char: string, colors: Set<string>): string[] {
  return char === '?' ? Array.from(colors) : [char];
}

// perform a depth-first for a pattern that fits the string
function getPattern(code: string, colors: Set<string>): string {
  // start with base pattern
  var pattern: string = '';

  // create an array where each item is an array of possible values at each char position
  // each item will have length of either 1 or number of unique colors in code
  var searchArray: string[][] = code
    .split('')
    .map((v) => getTestChars(v, colors));

  return pattern;
}

// return total cost to create pattern that can be repeated to match the given lines
function doPart1() {
  /*
    given a line of colors mixed with wildcards (e.g. rgbrgb, r???g?), determine fewest # of chars that can be repeated to match the string

    rgbrgbrgbr - rgb => rgb+rgb+rgb+r(gb)
    ?rv - vr => vr+v(r)
    o??v???y - ovyvo => ovyvo+ovy(vo)
    roygb? - roygb => roygb+r(oybg)
    */

  /*
    string must be at least as long as # of unique colors

    make a set of all non-wildcard colors?

    do something with regex?
        build dynamic regex and test with repeating pattern?
    */

  var totalCost: number = 0;

  for (var line of lines) {
    var colorSet = new Set(line.replaceAll('?', ''));

    // if set has only ? or ?+1 color, only 1 color needed
    if (colorSet.size <= 1) {
      totalCost += 1;
      continue;
    }

    // test patterns of increasing length against padded total string using depth-first search
    var pattern = getPattern(line, colorSet);

    // add length of pattern to total cost
    totalCost += pattern.length;
  }
  console.log(totalCost);
}

console.log('executing part 1');

doPart1();

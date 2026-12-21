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
  // truncate repeated pattern to maxLength
  return pattern.repeat(repetitions);
}

// create regex from repeated string
// e.g. ?vr, length 4 => .vr.
//      o??v???y, length 10 => o..v...y..
function createRegex(baseString: string, maxLength: number): string {
  return baseString.replace('?', '.').padEnd(maxLength, '.');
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

    // test patterns of increasing length against padded total string
  }
  console.log(totalCost);
}

console.log('executing part 1');

doPart1();

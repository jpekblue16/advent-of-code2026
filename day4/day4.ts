import * as fs from 'fs';
import { start } from 'repl';

const TESTING: boolean = false;
const fileName: string = TESTING ? 'test.txt' : 'input.txt';
const data = fs.readFileSync(fileName, 'utf-8');
const lines: string[] = data.split(/\r?\n/);

const COLORS: string = 'roygbv';

// checks that every patternLength-th char is equal or wild
function everyNthCharMatches(
  code: string,
  patternLength: number,
  startingPos: number,
): boolean {
  var startingChar: string = code.at(startingPos)!;
  for (
    var i: number = startingPos + patternLength;
    i < code.length;
    i += patternLength
  ) {
    var curChar: string = code.at(i)!;
    // if the starting char is wild, set it to this char
    if (startingChar == '?') {
      startingChar = curChar;
    }
    // otherwise, if the curChar isn't wild and doesn't match, the pattern is invalid
    else if (curChar != '?' && curChar != startingChar) {
      return false;
    }
  }
  // each character matches, the pattern is valid for the given starting position
  return true;
}

function checkPatternLength(code: string, patternLength: number): boolean {
  // from 0 to patternLength, cycle through starting chars
  for (var startingPos = 0; startingPos < patternLength; ++startingPos) {
    // if the chars at the same repeated position don't match, the pattern is invalid
    if (!everyNthCharMatches(code, patternLength, startingPos)) {
      return false;
    }
  }
  return true;
}

function findPatternLength(code: string): number {
  // check for each possible pattern length (up to length of the entire line)
  for (
    var patternLength: number = 1;
    patternLength < code.length;
    ++patternLength
  ) {
    // for each character within the first pattern length, iterate over the line in increments of patternLength
    if (checkPatternLength(code, patternLength)) return patternLength;
  }
  // if no other pattern is found, pattern can only be the full line
  return patternLength;
}

// return total cost to create pattern that can be repeated to match the given lines
function doPart1(): number {
  /*
    given a line of colors mixed with wildcards (e.g. rgbrgb, r???g?), determine fewest # of chars that can be repeated to match the string

    rgbrgbrgbr - rgb => rgb+rgb+rgb+r(gb)
    ?rv - vr => vr+v(r)
    o??v???y - ovyvo => ovyvo+ovy(vo)
    roygb? - roygb => roygb+r(oybg)
    */

  /*
    iterate over the line in increasing increments and look for any incompatible chars
    */

  var totalCost: number = 0;

  // for each line
  for (var line of lines) {
    // check for each possible length of repeated pattern
    totalCost += findPatternLength(line);
  }
  return totalCost;
}

function doPart2(): number {
  /*
    same as part 1 except all input lines are combined into 1 single line
  */
  // join lines without carriage returns
  const fullLine = lines.join('');

  return findPatternLength(fullLine);
}

console.log('executing part 1');

console.log(doPart1());

console.log('executing part 2');

console.log(doPart2());

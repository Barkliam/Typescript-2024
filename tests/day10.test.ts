import {AbstractDayTest} from './AbstractDayTest';

class Day10Test extends AbstractDayTest<any> {
    constructor() {
        super(10);
    }
}

const dayTest = new Day10Test();

test('Day 10 Part 1 Test Input 1', () => {
    dayTest.testPart(1, 36, 1);
});
// test('Day 10 Part 1 Test Input 2', () => {
//     dayTest.testPart(1, 772, 2);
// });
// test('Day 10 Part 1 Test Input 3', () => {
//     dayTest.testPart(1, 1930, 3);
// });
//
// test('Day 10 Part 2 Test Input 1', () => {
//     dayTest.testPart(2, '80', 1);
// });

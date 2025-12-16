
function calculateWater(heights) {
    const n = heights.length;
    if (n === 0) return { totalWater: 0 };

    const leftMax = new Array(n).fill(0);
    const rightMax = new Array(n).fill(0);

    leftMax[0] = heights[0];
    for (let i = 1; i < n; i++) {
        leftMax[i] = Math.max(leftMax[i - 1], heights[i]);
    }

    rightMax[n - 1] = heights[n - 1];
    for (let i = n - 2; i >= 0; i--) {
        rightMax[i] = Math.max(rightMax[i + 1], heights[i]);
    }

    let totalWater = 0;
    for (let i = 0; i < n; i++) {
        const level = Math.min(leftMax[i], rightMax[i]);
        const water = Math.max(0, level - heights[i]);
        totalWater += water;
    }

    return { totalWater };
}

const testCases = [
    { input: [0,4,0,0,0,6,0,6,4,0], expected: 18 },
    { input: [3, 0, 3], expected: 3 },
    { input: [1, 2, 3, 4], expected: 0 },
    { input: [4, 2, 0, 3, 2, 5], expected: 9 }
];

let allPassed = true;
testCases.forEach((test, index) => {
    const result = calculateWater(test.input).totalWater;
    if (result === test.expected) {
        console.log(`Test Case ${index + 1}: PASS (Input: [${test.input}], Output: ${result})`);
    } else {
        console.error(`Test Case ${index + 1}: FAIL (Input: [${test.input}], Expected: ${test.expected}, Got: ${result})`);
        allPassed = false;
    }
});

if (allPassed) {
    console.log("All algorithm tests passed!");
} else {
    process.exit(1);
}

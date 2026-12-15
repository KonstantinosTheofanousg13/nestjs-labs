/*
 * QUESTION: Two Sum
 *
 * You are given an array of order amounts and a target amount.
 * Return the indexes of the two orders whose amounts add up exactly to the target.
 * Each order can be used only once. Assume there is at most one answer.
 * If no pair adds up to the target, return an empty array.
 *
 * Example 1:
 *   Input:  amounts = [300, 150, 700, 50], target = 750
 *   Output: [2, 3]        (700 + 50 = 750)
 *
 * Example 2:
 *   Input:  amounts = [1, 2, 3], target = 100
 *   Output: []
 *
 * Write: function twoSum(nums: number[], target: number): number[]
 * Target: O(n) time.
 *
 * RUN: npx tsx two-sum.ts
 */


function twoSum(nums: number[], target: number): number[] {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }
    return [];
}


function twoSumMap(nums: number[], target: number): number[] {
    let map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const need = target - nums[i];
        if (map.has(need)) {
            return [map.get(need)!, i];
        }
        map.set(nums[i], i);
    }
    return [];
}


console.log(twoSum([300, 150, 700, 50], 750));
console.log(twoSum([1, 2, 3], 100));
console.log(twoSumMap([300, 150, 700, 50], 750));
console.log(twoSumMap([1, 2, 3], 100));


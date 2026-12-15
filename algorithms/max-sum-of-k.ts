/*
 * QUESTION: Busiest k Days in a Row
 *
 * You are given the daily trading volumes, in order, and a number k.
 * Return the biggest total volume of any k consecutive days.
 * If k is 0 or bigger than the number of days, return 0.
 *
 * Example 1:
 *   Input:  volumes = [2, 1, 5, 1, 3, 2], k = 3
 *   Output: 9             (5 + 1 + 3)
 *
 * Example 2:
 *   Input:  volumes = [4, 2], k = 3
 *   Output: 0
 *
 * Write: function maxSumOfK(nums: number[], k: number): number
 * Target: O(n) time, O(1) space.
 *
 * RUN: npx tsx max-sum-of-k.ts
 */

function maxSumOfK(nums: number[], k: number): number {
    let best = 0;
    for (let i = 0; i <= nums.length - k; i++) {
        let sum = 0;
        for (let j = i; j < i + k; j++) {
            sum += nums[j];
        }
        best = Math.max(best, sum);
    }
    return best;
}


function maxSumOfKFast(nums: number[], k: number): number {
    let best = 0;
    let sum = 0;
    if (k <= 0 || k > nums.length){
        return best;
    }
    for (let i= 0; i < k; i++){
        sum += nums[i];
    }
    best = sum;
    for (let i= k; i < nums.length; i++){
        sum += nums[i];
        sum -= nums[i - k];
        best = Math.max(best, sum);
    }
    return best;
}


console.log(maxSumOfKFast([2, 1, 5, 1, 3, 2], 3));
console.log(maxSumOfK([2, 1, 5, 1, 3, 2], 3));// expect 9
// console.log(maxSumOfK([4, 2], 3));
// console.log(maxSumOfKFast([4, 2], 5)); // expect 0

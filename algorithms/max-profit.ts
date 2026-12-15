/*
 * QUESTION: Best Time to Buy and Sell
 *
 * You are given the daily prices of an instrument, in order.
 * You may buy once and sell once, and you must buy before you sell.
 * Return the biggest profit you can make. If no profit is possible, return 0.
 *
 * Example 1:
 *   Input:  prices = [7, 1, 5, 3, 6, 4]
 *   Output: 5             (buy at 1, sell at 6)
 *
 * Example 2:
 *   Input:  prices = [7, 6, 4, 3, 1]
 *   Output: 0             (the price only falls)
 *
 * Write: function maxProfit(prices: number[]): number
 * Target: O(n) time, O(1) space.
 *
 * RUN: npx tsx max-profit.ts
 */


function maxProfit(prices: number[]): number{
    let best = 0;
    for (let i = 0; i < prices.length; i++) {
        for (let j = i+1; j < prices.length; j++) {
            const profit = prices[j] - prices[i];
            best = Math.max(best, profit);
        }
    }
    return best;
}

function maxProfitFast(prices: number[]): number{
    let best = 0;
    let minPrice = Infinity;
    for (let i = 0; i < prices.length; i++) {
        if (prices[i] < minPrice) {
            minPrice = prices[i];
        }
        best = Math.max(best, prices[i] - minPrice);
    }
    return best;
}


console.log(maxProfit([7, 1, 5, 3, 6, 4]));
console.log(maxProfit([7, 6, 4, 3, 1]));
console.log(maxProfitFast([7, 1, 5, 3, 6, 4]));
console.log(maxProfitFast([7, 6, 4, 3, 1]));

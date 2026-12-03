class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let maxProfit = 0;
        let left = 0;

        for(let i = 1; i < prices.length; i++) {
            if(prices[i] - prices[left] > maxProfit) {
                maxProfit = prices[i] - prices[left];
            }

            if(prices[i] < prices[left]) {
                left = i;
            }
        }

        return maxProfit;

    }
}

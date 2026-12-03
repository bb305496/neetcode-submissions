class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let maxProfit = 0;
        let p1 = 0;
        let p2 = 1;

        while(p2 < prices.length) {
            if(prices[p2] - prices[p1] > maxProfit) {
                maxProfit = prices[p2] - prices[p1];
            }

            if(prices[p1] > prices[p2]) {
                p1 = p2;
            }

            p2++;
        }

        return maxProfit;
    }
}

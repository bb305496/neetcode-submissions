class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let p1 = 0;
        let p2 = heights.length - 1;
        let best = 0;

        while(p1 < p2) {
            let minHeight = Math.min(heights[p1], heights[p2]);
            let currentCap = minHeight * (p2 - p1);
            
            if(best < currentCap) {
                best = currentCap;
            }

            if(heights[p1] <= heights[p2]) {
                p1++;
            } else {
                p2--;
            }
        }

        return best;
    }
}

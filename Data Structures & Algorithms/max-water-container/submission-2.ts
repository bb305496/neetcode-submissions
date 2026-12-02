class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let left = 0;
        let right = heights.length - 1;
        let maxWater = 0;

        while (left < right) {
            let currentMinMaxLevel = Math.min(heights[left], heights[right]);
            if(maxWater < currentMinMaxLevel * (right - left)) {
                maxWater = currentMinMaxLevel * (right - left)
            }

            if(heights[left] < heights[right]) {
                left++;
            } else {
                right--;
            }
        }

        return maxWater;
    }
}

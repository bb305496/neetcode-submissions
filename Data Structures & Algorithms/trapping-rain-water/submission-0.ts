class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        let p1 = 0;
        let p2 = height.length - 1;

        let leftMax = height[p1];
        let rightMax = height[p2];

        let water = 0;

        while(p1 < p2) {
            if(leftMax < rightMax) {
                p1++;
                leftMax = Math.max(leftMax, height[p1]);
                water += leftMax - height[p1];
            } else {
                p2--;
                rightMax = Math.max(rightMax, height[p2]);
                water += rightMax - height[p2];
            }
        }

        return water;
    }
}

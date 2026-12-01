class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const result = new Array(nums.length);

        let productLeft = 1;
        for(let i = 0; i < result.length; i++) {
            result[i] = productLeft;
            productLeft *= nums[i];
        }

        let productRight = 1;
        for(let i = nums.length - 1; i >= 0; i--) {
            result[i] *= productRight;
            productRight *= nums[i];
        }

        return result;
    }
}

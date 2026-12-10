class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const map = new Map<number, number>();

        for(let i = 0; i < nums.length; i++) {
            const needed = target - nums[i];

            if(map.has(needed)) {
                return [i, map.get(needed)]
            }

            map.set(nums[i], i)
        }

    }
}

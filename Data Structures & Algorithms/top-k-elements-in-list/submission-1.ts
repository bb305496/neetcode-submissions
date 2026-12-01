class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const map = new Map<number, number>();

        for(const num of nums) {
            if(!map.has(num)) {
                map.set(num, 1);
            } else {
                map.set(num, map.get(num)+1);
            }
        }
        
        const buckets = new Array<number[]>(nums.length+1).fill(null).map(() => []);

        for(const [num, freq] of map) {
            buckets[freq].push(num);
        }

        const result = [];

        for(let i = buckets.length - 1; i >= 0; i--) {
            for(const num of buckets[i]) {
                result.push(num);
                if(result.length === k) {
                    return result;
                }
            }
        }

        return result;
        
    }
}

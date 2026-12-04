class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        const map = new Map<string, number>();
        let left = 0;
        let maxFreq = 0;
        let maxLength = 0;

        for(let i = 0; i < s.length; i++) {
            if(!map.has(s[i])) {
                map.set(s[i], 1);
            } else {
                map.set(s[i], map.get(s[i]) + 1);
            }
            
            maxFreq = Math.max(maxFreq, map.get(s[i]));

            if((i - left + 1) - maxFreq > k) {
                map.set(s[left], map.get(s[left]) - 1);
                left++;
            }

            maxLength = Math.max(maxFreq, i - left + 1);
        }

        return maxLength;
    }
}

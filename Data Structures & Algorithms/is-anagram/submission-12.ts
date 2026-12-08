class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if(s.length !== t.length) return false;

        const arr1 = new Array(26).fill(0);

        for(let i = 0; i < s.length; i++) {
            arr1[s.charCodeAt(i) - 'a'.charCodeAt(0)]++;
            arr1[t.charCodeAt(i) - 'a'.charCodeAt(0)]--;
        }

        for(const num of arr1) {
            if(num !== 0) {
                return false;
            }
        }

        return true;
    }
}

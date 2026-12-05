class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        if(s1.length > s2.length) return false;

        const arr1 = new Array(26).fill(0);
        const arr2 = new Array(26).fill(0);
        const aCode = 'a'.charCodeAt(0);

        for(let i = 0; i < s1.length; i++) {
            arr1[s1.charCodeAt(i) - aCode]++;
            arr2[s2.charCodeAt(i) - aCode]++;
        }

        const arr1Str = arr1.toString();

        if(arr1Str === arr2.toString()) {
            return true;
        }

        for(let i = s1.length; i < s2.length; i++) {
            arr2[s2.charCodeAt(i) - aCode]++;

            arr2[s2.charCodeAt(i - s1.length) - aCode]--;

            if(arr1Str === arr2.toString()) {
                return true;
            }
        }

        return false;
    }
}

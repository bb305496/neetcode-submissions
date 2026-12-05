class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        if (s1.length > s2.length) return false;

        const s1Arr = new Array(26).fill(0);
        const s2Arr = new Array(26).fill(0);

        for(let i = 0; i < s1.length; i++) {
            s1Arr[s1.charCodeAt(i) - 'a'.charCodeAt(0)]++;
            s2Arr[s2.charCodeAt(i) - 'a'.charCodeAt(0)]++;
        }

        if(s1Arr.toString() === s2Arr.toString()) {
            return true;
        }

        for(let i = s1.length; i < s2.length; i++) {
            s2Arr[s2.charCodeAt(i) - 'a'.charCodeAt(0)]++;

            s2Arr[s2.charCodeAt(i - s1.length) - 'a'.charCodeAt(0)]--;

            if(s1Arr.toString() === s2Arr.toString()) {
                return true;
            }
        }

        return false;


    }
}

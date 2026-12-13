class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s: string, t: string): string {
        if(s.length < t.length) return "";

        const neededMap = new Map<string, number>();

        for(const char of t) {
            neededMap.set(char, (neededMap.get(char) || 0) + 1);
        }

        const windowMap = new Map<string, number>();
        let left = 0;
        let needed = neededMap.size;
        let have = 0;
        let minStart = 0;
        let minLen = Infinity;

        for(let right = 0; right <= s.length; right++) {
            const rightChar = s[right];
            windowMap.set(rightChar, (windowMap.get(rightChar) || 0) + 1);

            if(neededMap.has(rightChar) && neededMap.get(rightChar) === windowMap.get(rightChar)) {
                have++;
            }

            while(have === needed) {
                const currentLen = right - left + 1;
                if(currentLen < minLen) {
                    minLen = currentLen;
                    minStart = left;
                }

                const leftChar = s[left];
                windowMap.set(leftChar, windowMap.get(leftChar) - 1);

                if(neededMap.has(leftChar) && neededMap.get(leftChar) > windowMap.get(leftChar)) {
                    have--;
                }


                left++;
            }

        }

        if(minLen === Infinity) {
            return "";
        } else {
            return s.substring(minStart, minStart + minLen);
        }
    }
}

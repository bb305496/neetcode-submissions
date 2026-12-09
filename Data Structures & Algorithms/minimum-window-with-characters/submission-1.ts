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
        let needed = neededMap.size;
        let have = 0;
        let left = 0;
        let minLen = Infinity;
        let minStart = 0;

        for(let right = 0; right < s.length; right++) {
            const char = s[right];
            windowMap.set(char, (windowMap.get(char) || 0) + 1);

            if(neededMap.has(char)) {
                if(neededMap.get(char) === windowMap.get(char)) {
                    have++;
                }
            }

            while(have === needed) {
                let currentLen = right - left + 1;
                if(currentLen < minLen) {
                    minLen = currentLen;
                    minStart = left;
                }

                const leftChar = s[left];

                windowMap.set(leftChar, windowMap.get(leftChar) - 1);

                if(neededMap.has(leftChar) && windowMap.get(leftChar) < neededMap.get(leftChar)) {
                    have--;
                }

                left++;
            }
        }

        if(minLen === Infinity) {
            return ""
        } else {
            return s.substring(minStart, minStart + minLen)
        }
    }
}

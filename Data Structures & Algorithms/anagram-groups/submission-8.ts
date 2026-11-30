class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const map = new Map<string, string[]>();

        for(const word of strs) {
            const arr = new Array(26).fill(0);

            for(let i = 0; i < word.length; i++) {
                arr[word.charCodeAt(i) - 'a'.charCodeAt(0)]++;
            }

            const key = arr.toString();
            if(!map.has(key)) {
                map.set(key, [])
            }

            map.get(key).push(word);
        }

        return Array.from(map.values());


    }
}

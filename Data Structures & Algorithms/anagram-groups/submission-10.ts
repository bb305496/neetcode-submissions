class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const anagrams_map = new Map<string, string[]>();

        for(const word of strs) {
            const key_array = new Array(26).fill(0);
            for(let i = 0; i < word.length; i++) {
                key_array[word.charCodeAt(i) - 'a'.charCodeAt(0)]++;
            }

            let key = key_array.toString();

            if(!anagrams_map.has(key)) {
                anagrams_map.set(key, [])
            }

            anagrams_map.get(key).push(word);

        }

        return Array.from(anagrams_map.values());
    }
}

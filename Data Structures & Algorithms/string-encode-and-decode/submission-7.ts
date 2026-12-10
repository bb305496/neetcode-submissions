class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        let coded = "";

        for(const word of strs) {
            coded += word.length + "#" + word;
        }

        return coded;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        const result: string[] = [];

        let i = 0;

        while(i < str.length) {
            const hashIndex = str.indexOf("#", i);
            const wordLen = parseInt(str.slice(i, hashIndex));

            const wordStart = hashIndex + 1;
            const wordEnd = wordStart + wordLen;

            const word = str.slice(wordStart, wordEnd);
            result.push(word);

            i = wordEnd;
        }

        return result;

    }
}

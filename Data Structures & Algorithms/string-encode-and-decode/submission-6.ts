class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        let coded = ""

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
        const decoeded: string[] = [];
        let i = 0;

        while(i < str.length) {
            const hashIndex = str.indexOf('#', i);
            const wordLength = parseInt(str.substring(i, hashIndex));

            const wordStart = hashIndex + 1;
            const wordEnd = wordLength + wordStart;

            const word = str.substring(wordStart, wordEnd);

            decoeded.push(word);

            i = wordEnd;
        }

        return decoeded;
    }
}

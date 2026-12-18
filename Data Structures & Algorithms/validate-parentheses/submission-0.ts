class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const stack: string[] = [];

        for(const char of s) {
            if(char === '(') {
                stack.push('(')
            } else if (char === '[') {
                stack.push('[')
            } else if (char === '{') {
                stack.push("{")
            } 

            if(char === ')') {
                const removedChar = stack.pop();
                if(removedChar !== '(') {
                    return false;
                }
            }

            if(char === '}') {
                const removedChar = stack.pop();
                if(removedChar !== '{') {
                    return false;
                }
            }

            if(char === ']') {
                const removedChar = stack.pop();
                if(removedChar !== '[') {
                    return false;
                }
            }
        }

        if(stack.length === 0) {
            return true;
        } else {
            return false;
        }

    }
}

class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens: string[]): number {
    if(tokens.length === 1) {
        return Number(tokens[0]);
    }
    const stack = [];
    let result = 0;

    for(const val of tokens) {
        if(val === '+') {
            const val1 = stack.pop();
            const val2 = stack.pop();

            result = Number(val1) + Number(val2);
            stack.push(result)
        } else if(val === '-') {
            const val1 = stack.pop();
            const val2 = stack.pop();

            result = Number(val2) - Number(val1);
            stack.push(result)
        } else if(val === '*') {
            const val1 = stack.pop();
            const val2 = stack.pop();

            result = Number(val1) * Number(val2);
            stack.push(result)
        } else if(val === '/') {
            const val1 = stack.pop();
            const val2 = stack.pop();

            result = Number(val2) / Number(val1);
            result = Math.trunc(result);
            stack.push(result)
        } else {
            stack.push(val);
        }
    }

    return result;
    }
}

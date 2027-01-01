class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        const stack = [];
        const result = new Array(temperatures.length).fill(0);

        for(let i = 0; i < temperatures.length; i++) {
            while(stack.length > 0 && temperatures[i] > temperatures[stack[stack.length - 1]]) {
                const index = stack.pop();
                const days = i - index;
                result[index] = days;
            }

            stack.push(i);
        }

        return result;
    }
}

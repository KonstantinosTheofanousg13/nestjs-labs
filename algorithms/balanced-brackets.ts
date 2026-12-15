/*
 * QUESTION: Balanced Brackets
 *
 * You are given a string that contains the brackets ( ) [ ] { } and possibly other characters.
 * Return true if every opening bracket is closed by the same type of bracket,
 * in the correct order. Otherwise, return false.
 *
 * Example 1:
 *   Input:  "{[()]}"
 *   Output: true
 *
 * Example 2:
 *   Input:  "([)]"
 *   Output: false         (the [ is closed by ) )
 *
 * Example 3:
 *   Input:  "(("
 *   Output: false         (never closed)
 *
 * Write: function isBalanced(s: string): boolean
 * Target: O(n) time.
 *
 * RUN: npx tsx balanced-brackets.ts
 */

function isBalanced(input: string): boolean {
    const pairs: Record<string, string> = {')': '(', ']': '[', '}': '{'};
    const stack: string[] = [];
    for (const char of input) {
        if (char === '(' || char === '[' || char === '{') {
            stack.push(char);
            continue;
        }
        if (!(char in pairs)) {
            continue;
        }
        if (stack.pop() !== pairs[char]) {
            return false;
        }
    }
    return stack.length === 0;
}


console.log(isBalanced('{[()]}')); // expect true
console.log(isBalanced('([)]'));   // expect false
console.log(isBalanced('(('));// expect false
console.log(isBalanced(')('))
console.log(isBalanced('a(b]c'));
console.log(isBalanced(''));
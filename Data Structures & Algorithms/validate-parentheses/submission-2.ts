class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const map = new Map<string, string>()
        map.set(']', '[')
        map.set(')', '(')
        map.set('}', '{')
        const stack : string[] = []
        for(const x of s){
            if(map.has(x)){
                if(stack.pop() !== map.get(x)){
                    return false
                }
            }
            else{
                stack.push(x)
            }


        }
         return stack.length === 0
       


        
            
        
    }
}

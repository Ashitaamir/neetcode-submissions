class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
      const lower = s.toLowerCase()
      let clean = ''
      for(const ch of lower){
        let isCharacter = ch >= 'a' && ch <= 'z'
        let isDigit = ch >= '0' && ch <= '9'
        if(isCharacter || isDigit){
            clean = clean + ch
        }
        
      }
      let left = 0
      let right = clean.length - 1
      while(left < right){
        if(clean[left] !== clean[right]){
            return false
        }
        left++
        right--
      
      }
      return true 

    }
}

class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
    const strReg = s.match(/[a-zA-Z0-9]/g) 
  
  if(!strReg) return true
  
  
   const str1 =  strReg.join("")
   const str2 = str1.split("").reverse().join("")
  
  return str1.toLowerCase() === str2.toLowerCase()
    }
}

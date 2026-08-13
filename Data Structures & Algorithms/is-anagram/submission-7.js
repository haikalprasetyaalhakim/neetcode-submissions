class Solution {
  /**
   * @param {string} s
   * @param {string} t
   * @return {boolean}
   */
  isAnagram(s, t) {
      if(s.length !== t.length) return false;
  
  const target = new Map(Object.entries(s.split("").reduce((acc, curr) => {
    acc[curr] = (acc[curr] ?? 0) + 1;
    return acc;
  }, {})));
  
  for(let i = 0; i < t.length; i++) {
    const letter = t[i];
    if(!target.has(letter)) return false;
    
    const decrease = target.get(letter) - 1;
    if(decrease < 0) return false;
    
    target.set(letter, decrease);
  }
  
  return true
  }
}

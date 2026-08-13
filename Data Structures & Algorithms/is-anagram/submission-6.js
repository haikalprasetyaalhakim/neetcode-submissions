class Solution {
  /**
   * @param {string} s
   * @param {string} t
   * @return {boolean}
   */
  isAnagram(s, t) {
        if(s.length !== t.length) return false

    const target = new Map(Object.entries(s.split("").reduce((acc, curr, idx) => { 
      acc[curr] = (acc[curr] ?? 0) + 1
      return acc;
    }, {})));
  
  for(let i = 0; i < t.length; i++) {
    const count = target.get(t[i]);
    if(target.has(t[i])) {
      if(count === 0) return false;
      target.set(t[i], count - 1);
    }
  }
  
  return [...target].every(([key, value]) => value === 0)
  }
}

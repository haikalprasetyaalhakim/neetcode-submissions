class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
     const map = new Map();
  
  for(let i = 0; i < strs.length; i++) {
    const sortedString = strs[i].split("").sort().join("");
    if(!map.get(sortedString)) {
      map.set(sortedString, [strs[i]])
      continue;
    }
    
    map.set(sortedString, [...map.get(sortedString), strs[i]])
  }
  
  return Object.values(Object.fromEntries(map)).sort();
    }
}

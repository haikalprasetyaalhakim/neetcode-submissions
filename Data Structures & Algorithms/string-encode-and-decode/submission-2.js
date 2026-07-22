class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
      return strs.map((str) => {
    return `${str.length}#${str}`
  }).join("")
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
       if(!str) return []
  
  const result = [];
  let pointer = 0;
  
  while(pointer < str.length) {
    const hashIndex = str.indexOf("#", pointer);
    const length = Number(str.slice(pointer, hashIndex));
    const words = str.slice(hashIndex + 1, hashIndex + 1 + length)
    result.push(words ?? "")
    
    pointer = words.length + hashIndex + 1
  }
  
  return result
    }
}

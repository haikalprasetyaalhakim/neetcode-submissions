class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
      const map = new Map();
  
  for(let i = 0; i < nums.length; i++) {
    if(map.get(nums[i])){
      map.get(nums[i]).push(nums[i]);
      continue
    }
    
    map.set(nums[i], [nums[i]])
  }
  
  return Object.values(Object.fromEntries(map)).sort((a,b) => b.length - a.length).slice(0, k).map((data) => data[0]);
    }
}

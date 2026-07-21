class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
      let output = [];

 for(let i = 0; i < nums.length; i++) {
   const inital = nums[i];
    for(let j = i + 1; j < nums.length; j++) {
      const calculate = inital + nums[j];
      if(calculate === target) {
        output = [i, j]
        break;
      }
    }
 }
  
  return output;
    }
}

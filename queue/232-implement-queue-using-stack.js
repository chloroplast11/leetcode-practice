
var MyQueue = function() {
  this.stackIn = [];
  this.stackOut = [];
};

/** 
 * @param {number} x
 * @return {void}
 */
MyQueue.prototype.push = function(x) {
  this.stackIn.push(x);
};

/**
 * @return {number}
 */
MyQueue.prototype.pop = function() {
  if(this.stackOut.length == 0){
    while(this.stackIn.length){
      this.stackOut.push(this.stackIn.pop());
    }
  }

  return this.stackOut.pop();
};

/**
 * @return {number}
 */
MyQueue.prototype.peek = function() {
  if(this.stackOut.length == 0){
    while(this.stackIn.length){
      this.stackOut.push(this.stackIn.pop());
    }
  }
  const val = this.stackOut.pop();
  this.stackOut.push(val);
  return val;
};

/**
 * @return {boolean}
 */
MyQueue.prototype.empty = function() {
  return (this.stackIn.length + this.stackOut.length) === 0;
};

/** 
 * Your MyQueue object will be instantiated and called as such:
 * var obj = new MyQueue()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.peek()
 * var param_4 = obj.empty()
 */

 var obj = new MyQueue()
obj.push(1);
obj.push(2);
obj.push(3);
 var param_2 = obj.pop()
 var param_3 = obj.peek()
 var param_4 = obj.empty()

 console.log(param_2, param_3, param_4)
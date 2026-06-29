class MyQueue:

    def __init__(self):
        self.stackIn = []
        self.stackOut = []

    def push(self, x: int) -> None:
        self.stackIn.append(x)
        

    def pop(self) -> int:
        if len(self.stackOut) == 0:
            while len(self.stackIn) > 0:
                self.stackOut.append(self.stackIn.pop())
        
        return self.stackOut.pop()
        

    def peek(self) -> int:
        if len(self.stackOut) == 0:
            while len(self.stackIn) > 0:
                self.stackOut.append(self.stackIn.pop())
        val = self.stackOut.pop()
        self.stackOut.append(val)
        return val

    def empty(self) -> bool:
        return len(self.stackOut) + len(self.stackIn) == 0


# Your MyQueue object will be instantiated and called as such:
# obj = MyQueue()
# obj.push(x)
# param_2 = obj.pop()
# param_3 = obj.peek()
# param_4 = obj.empty()
# index: 0  1  2  3  4
#       [_, _, C, D, _]
#           ↑        ↑
#         front    rear

class MyCircularQueue:

    def __init__(self, k: int):
        self.queue = [None] * k
        self.f = 0 # front pointer
        self.r = 0 # rear pointer
        self.k = k

    def enQueue(self, value: int) -> bool:
        if self.f == self.r and self.queue[self.f] is not None:
            return False 
        self.queue[self.r] = value
        self.r = (self.r + 1) % self.k
        return True

    def deQueue(self) -> bool:
        if self.f == self.r and self.queue[self.f] is None:
            return False 
        self.queue[self.f] = None
        self.f = (self.f + 1) % self.k
        return True

    def Front(self) -> int:
        if self.isEmpty():
            return -1
        return self.queue[self.f]
        

    def Rear(self) -> int:
        if self.isEmpty():
            return -1
        return self.queue[(self.r + self.k - 1) % self.k]

    def isEmpty(self) -> bool:
        return True if self.r == self.f and self.queue[self.f] is None else False
        

    def isFull(self) -> bool:
        return True if self.r == self.f and self.queue[self.f] is not None else False


# Your MyCircularQueue object will be instantiated and called as such:
# obj = MyCircularQueue(k)
# param_1 = obj.enQueue(value)
# param_2 = obj.deQueue()
# param_3 = obj.Front()
# param_4 = obj.Rear()
# param_5 = obj.isEmpty()
# param_6 = obj.isFull()
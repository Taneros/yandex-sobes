class QueueNode {
  constructor(val) {
    this.val = val
    this.next = null
  }
}


class Queue {
  constructor(){
    this.front = null
    this.back = null
  }

  enqueue(val) {
    const newNode = new QueueNode(val)

    if(this.back) {
      this.back.next = newNode
    }

    this.back = newNode

    if(this.front == null) {
      this.front = newNode
    }
  }

  dequeue() {
    if(this.front == null) {
      return null
    }

    const value = this.front.val
    this.front = this.front.next

    if(this.front == null) {
      this.back = null
    }

    return value

  }

  isEmpty() {
    return this.front == null
  }

}

module.exports = Queue
// task.js
class Task{
    constructor(title = 'defualt', describe = '', date = null, importance = "low", itemId = null, status = false){
        this.title = title;
        this.date = date ? date : new Date();
        this.describe = describe;
        this.status = status;
        this.importance = importance;
        this.itemId = itemId;
        this.id = crypto.randomUUID();
    }

    changeStatus(){
        this.status = !this.status;
    }
}

class Item{
    constructor(name, color){
        this.tasks = [];
        this.name = name;
        this.color = color;
        this.id = crypto.randomUUID();
    }

    addTask (task){
        this.tasks.push(task);
    }

    deleteTask (taskId){
        this.tasks = this.tasks.filter(task => task.id != taskId)
    }
}

class Items{
    constructor(){
        this.items = []
    }

    addItem (item){
        this.items.push(item);
    }

    deleteItem (itemId){
        this.items = this.items.filter(item => item.id != itemId)
    }
}

export {Item, Task, Items};
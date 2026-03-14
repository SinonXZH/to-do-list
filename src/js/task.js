class Task{
    constructor(title, describe, data, importance){
        this.title = title;
        this.data = data;
        this.describe = describe;
        this.status = false;
        this.importance = importance;
        this.id = crypto.randomUUID();
    }

    changeStatus(){
        this.status = !this.status;
    }
}

class Item{
    constructor(name, color, id){
        this.tasks = [];
        this.name = name;
        this.color = color;
        this.id = id;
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
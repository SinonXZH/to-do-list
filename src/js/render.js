//render.js
export class Render{
    constructor (items){
        this.itemsArray = items;
        this.currentItem = null;
        this.currentTask = null;
        this.taskBox = document.querySelector("main");
        this.itemBox = document.querySelector(".sidebarItemBox");
        this.taskFormSataus = "Add";
    }

    addTask(task){
        const card = document.createElement("div");
        card.className = "taskCard";

        card.innerHTML = `
        <div class="taskMain">
            <input class="taskStatus" type="checkbox">
            <div class="taskInformation">
                <div class="taskText">
                    <h1 class="taskTitle">${task.title}</h1>
                    <p class="taskDescribe">：${task.describe}</p>
                </div>
                <div>
                    <p class="taskData">${task.date}</p>
                </div>
            </div>
        </div>
        <div class="taskChangeBtnBox">
            <div class="taskChangeBtn"></div>
            <div class="taskDeleteBtn">
                <svg class="icon-close1" viewBox="0 0 512.021 512.021">
                    <path d="M301.258,256.01L502.645,54.645c12.501-12.501,12.501-32.769,0-45.269c-12.501-12.501-32.769-12.501-45.269,0l0,0
                    L256.01,210.762L54.645,9.376c-12.501-12.501-32.769-12.501-45.269,0s-12.501,32.769,0,45.269L210.762,256.01L9.376,457.376
                    c-12.501,12.501-12.501,32.769,0,45.269s32.769,12.501,45.269,0L256.01,301.258l201.365,201.387
                    c12.501,12.501,32.769,12.501,45.269,0c12.501-12.501,12.501-32.769,0-45.269L301.258,256.01z"/>
                </svg>
            </div>
        </div>
        `
        //点击删除按钮的事件
        const deleteBtn = card.querySelector(".taskDeleteBtn");

        deleteBtn.addEventListener('click', (e) =>{
            e.stopPropagation();
            card.remove();
            
            if (typeof this.currentItem != "string"){
                this.currentItem.deleteTask(task.id);
            }
            else{
                this.itemsArray.items.find(item => item.id == task.itemId).deleteTask(task.id);
            }
        })

        const taskChangeBtn = card.querySelector(".taskChangeBtn");
        
        //点击修改按钮的事件
        const taskModelWrap = document.querySelector(".taskModelWrap");

        //呼出表单并改变表单状态和任务的指针
        taskChangeBtn.addEventListener('click', () =>{
            taskModelWrap.classList.add('visible');
            this.taskFormSataus = 'Change';
            this.currentTask = task;
        })

        this.taskBox.appendChild(card);
    }



    addItem (item){

        const card = document.createElement("div");
        card.dataset.id = item.id;

        card.className = "sidebarItemCard"

        card.innerHTML = `
        <span style="color: ${item.color};">#</span>
        <h2>${item.name}</h2>
        <p class="sidebarCardNum">${item.tasks.length}</p>
        <div class="sidebarItemDeleteBtn">
            <svg class="icon-close0" viewBox="0 0 512.021 512.021">
                <path d="M301.258,256.01L502.645,54.645c12.501-12.501,12.501-32.769,0-45.269c-12.501-12.501-32.769-12.501-45.269,0l0,0
                L256.01,210.762L54.645,9.376c-12.501-12.501-32.769-12.501-45.269,0s-12.501,32.769,0,45.269L210.762,256.01L9.376,457.376
                c-12.501,12.501-12.501,32.769,0,45.269s32.769,12.501,45.269,0L256.01,301.258l201.365,201.387
                c12.501,12.501,32.769,12.501,45.269,0c12.501-12.501,12.501-32.769,0-45.269L301.258,256.01z"/>
            </svg>
        </div>
        `

        //点击删除按钮的事件
        const deleteBtn = card.querySelector(".sidebarItemDeleteBtn");

        deleteBtn.addEventListener('click', (e) =>{
            e.stopPropagation();
            card.remove();

            this.itemsArray.deleteItem(item.id);

            this.currentItem = 'ALL';//删除card的时候指向'全部选择器'
            this.renderSelector(this.currentItem, this.itemsArray.items)//然后刷新页面
        })

        //点击卡片的事件
        card.addEventListener('click', ()=>{
            if (item != this.currentItem){
                this.taskBox.innerHTML = "";
                this.renderTasks(item);
                this.currentItem = item;
            }
        })

        this.itemBox.appendChild(card);
    }

    // removeTask(id){
    //     this.tasks = this.tasks.filter(task => task.id != id);
    // }

    renderTasks(item){
        item.tasks.forEach(e => {
            this.addTask(e);
        });
    }

    renderSelector(selector, items){
        switch (selector) {
            case 'ALL':
                this.taskBox.innerHTML = '';
                items.forEach((e) =>{
                    this.renderTasks(e);
                })
                break;
        }
    }
}
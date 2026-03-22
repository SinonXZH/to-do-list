//render.js
import { format, parse, isEqual , startOfDay } from "date-fns";

export class Render{
    constructor (items){
        this.itemsArray = items;
        this.currentItem = null;
        this.currentTask = null;
        this.currentDate = startOfDay(new Date());

        this.taskBox = document.querySelector("main");
        this.itemBox = document.querySelector(".sidebarItemBox");
        if (!this.taskBox || !this.itemBox ) {
        console.error("taskBox 或 itemBox 没有正确加载");
        }

        this.selectorAll = document.querySelector(".selectorAll");
        this.selectorToday = document.querySelector(".selectorToday");
        this.selectorTodayNum = 0;
        this.selectorDone = document.querySelector(".selectorDone");
        this.selectorDoneNum = 0;
        this.selectorImportant = document.querySelector(".selectorImportant");
        this.selectorImportantNum = 0;


        this.headerItemName = document.querySelector(".headerItemName");
        
        this.taskFormStatus = "Add";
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
                    <p class="taskData">${format(task.date, 'M月d日')}</p>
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

        switch (task.importance){
            case "low":
                card.style.borderLeft = "5px solid green";
                break;
            case "medium":
                card.style.borderLeft = "5px solid orange";
                break;
            case "high":
                card.style.borderLeft = "5px solid #D32F2F";
                break;
        }

        if (task.status){
            card.style.textDecoration = "line-through";
            card.style.opacity = "0.6";
            card.querySelector(".taskStatus").checked = true;
        }

        card.addEventListener('click', () =>{
            console.log(task);
        });


        //点击删除按钮的事件
        const deleteBtn = card.querySelector(".taskDeleteBtn");

        deleteBtn.addEventListener('click', (e) =>{
            e.stopPropagation();
            card.remove();
            
            //如果在item中则删除，如果在selector中则找到再删除
            if (typeof this.currentItem != "string"){
                this.currentItem.deleteTask(task.id);
            }
            else{
                this.itemsArray.items.find(item => item.id == task.itemId).deleteTask(task.id);
            }

            //改变计数器
            //找到对应item的计数器并改变
            this.itemBox.querySelector(`[data-id="${task.itemId}"]`)
            .querySelector(".sidebarCardNum")
            .innerHTML = this.currentItem.tasks.length;

            //改变全部选择器的计数器,改成变量储存然后增减可以节省性能,但是我懒得改了
            this.selectorAll.querySelector(".selectorAll>p").innerHTML = this.itemsArray.items
            .map(item => item.tasks)
            .flat().length;//flat方法只能对二维数组生效，由于item不是数组需要map提取使用

            //改变今天选择器的计数器
            if (isEqual(startOfDay(task.date), this.currentDate)){
            this.selectorTodayNum--;
            this.selectorToday.querySelector(".selectorToday>p").innerHTML = this.selectorTodayNum;
            }

            if (task.status){
                this.selectorDoneNum--;
                this.selectorDone.querySelector(".selectorDone>p").innerHTML = this.selectorDoneNum;
            }

            if (task.importance == "high"){
                this.selectorImportantNum--;
                this.selectorImportant.querySelector(".selectorImportant>p").innerHTML = this.selectorImportantNum;
            }

            //如果在selector中则刷新页面
            if (typeof this.currentItem == "string"){
                this.renderSelector(this.currentItem);
            }
        })

        const taskChangeBtn = card.querySelector(".taskChangeBtn");
        
        //点击修改按钮的事件
        const taskModelWrap = document.querySelector(".taskModelWrap");
        //呼出表单并改变表单状态和任务的指针
        taskChangeBtn.addEventListener('click', () =>{
            taskModelWrap.classList.add('visible');
            this.taskFormStatus = 'Change';
            this.currentTask = task;
        })

        //点击完成任务卡片的事件
        const taskStatus = card.querySelector(".taskStatus");

        taskStatus.addEventListener('change', () =>{
            if (taskStatus.checked){
                card.style.textDecoration = "line-through";
                card.style.opacity = "0.6";
                this.selectorDoneNum++;
                this.selectorDone.querySelector(".selectorDone>p").innerHTML = this.selectorDoneNum;
            }
            else{
                card.style.textDecoration = "none";
                card.style.opacity = "1";
                this.selectorDoneNum--;
                this.selectorDone.querySelector(".selectorDone>p").innerHTML = this.selectorDoneNum;
            }
            task.status = taskStatus.checked;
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
            this.addCurrentItemActive();
            
            //改变全部选择器的计数器
            this.renewSelectorAllNum();

            //改变今天选择器的计数器
            this.selectorTodayNum+=item.tasks.filter(task => isEqual(task.date, this.currentDate)).length;
            this.selectorToday.querySelector(".selectorToday>p").innerHTML = this.selectorTodayNum;

            //改变已完成选择器的计数器
            this.selectorDoneNum-=item.tasks.filter(task => task.status).length;
            this.selectorDone.querySelector(".selectorDone>p").innerHTML = this.selectorDoneNum;

            //改变重要选择器的计数器
            this.selectorImportantNum-=item.tasks.filter(task => task.importance == "high").length;
            this.selectorImportant.querySelector(".selectorImportant>p").innerHTML = this.selectorImportantNum;

            this.addCurrentItemActive();

            this.renderSelector(this.currentItem)//然后刷新页面
        })

        //点击卡片的事件
        card.addEventListener('click', ()=>{
            if (item != this.currentItem){
                this.taskBox.innerHTML = "";
                this.renderTasks(item);
                this.removeCurrentItemActive();//删除当前卡片的active样式
                this.currentItem = item;
                this.addCurrentItemActive();//为当前卡片添加样式
                this.headerItemName.textContent = item.name;
            }
        })

        this.itemBox.appendChild(card);
    }

    renderTasks(item){
        item.tasks.forEach(e => {
            this.addTask(e);
        });
    }

    renderSelector(selector = "ALL"){
        switch (selector) {
            case "ALL":
                this.taskBox.innerHTML = '';
                this.itemsArray.items.forEach((e) =>{
                    this.renderTasks(e);
                })
                break;
            case "TODAY":
                this.taskBox.innerHTML = '';
                this.itemsArray.items.forEach((item) =>{
                    item.tasks.forEach((task) =>{
                        if (isEqual(startOfDay(task.date), this.currentDate)){
                            this.addTask(task);
                        }
                    })
                })
                break;
            case "DONE":
                this.taskBox.innerHTML = '';
                this.itemsArray.items.forEach((item) =>{
                    item.tasks.forEach((task) =>{
                        if (task.status){
                            this.addTask(task);
                        }
                    })
                })
                break;
            case "IMPORTANT":
                this.taskBox.innerHTML = '';
                this.itemsArray.items.forEach((item) =>{
                    item.tasks.forEach((task) =>{
                        if (task.importance == "high"){
                            this.addTask(task);
                        }
                    })
                })
                break;
        }
    }

    addCurrentItemActive(){
        switch (true){

        case (typeof this.currentItem != "string"):
            this.itemBox.querySelector(`[data-id="${this.currentItem.id}"]`)
            .classList.add("active");
            break;

        case (this.currentItem == "ALL"):
            this.selectorAll.classList.add("active");
            break;

        case (this.currentItem == "TODAY"):
            this.selectorToday.classList.add("active");
            break;
        
        case (this.currentItem == "DONE"):
            this.selectorDone.classList.add("active");
            break;
        case (this.currentItem == "IMPORTANT"):
            this.selectorImportant.classList.add("active");
            break;
        }
    }

    removeCurrentItemActive(){
        switch (true){

        case (typeof this.currentItem != "string"):
            this.itemBox.querySelector(`[data-id="${this.currentItem.id}"]`)
            .classList.remove("active");
            break;
        case (this.currentItem == "ALL"):
            this.selectorAll.classList.remove("active");
            break;
        case (this.currentItem == "TODAY"):
            this.selectorToday.classList.remove("active");
            break;
        case (this.currentItem == "DONE"):
            this.selectorDone.classList.remove("active");
            break;
        case (this.currentItem == "IMPORTANT"):
            this.selectorImportant.classList.remove("active");
            break;
        }
    }

    renewSelectorAllNum(){
        this.selectorAll.querySelector(".selectorAll>p").innerHTML = this.itemsArray.items
        .map(item => item.tasks)
        .flat().length;
    }
}
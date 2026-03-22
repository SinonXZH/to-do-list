//events.js

import { Render } from "../js/render.js";
import { Task, Item, Items } from "../js/task.js";
import { format, parse, isEqual, startOfDay } from "date-fns";



//currentItem储存在render中
const allItems = new Items();
const render = new Render(allItems);


export function InitEvents (){
    addTask();
    addItem();
    defaultSet();
    selector();
}

function addTask (){
    const openTaskFormBtn = document.querySelector(".headerAddTaskBtn");
    const taskModelWrap = document.querySelector(".taskModelWrap");
    const taskFormCannalBtn = document.querySelector(".taskFormCannalBtn");
    const taskFormSubmitBtn = document.querySelector(".taskFormSubmitBtn");
    const taskForm = document.querySelector(".taskForm");
    

    // 打开任务表单
    openTaskFormBtn.addEventListener('click', () => {
        
        console.log(render.selectorTodayNum);

        if (typeof render.currentItem != "string"){
            taskModelWrap.classList.add('visible');
            render.taskFormStatus = "Add";
        }
        else {
            console.warn("添加任务时请选择对应的项目");
        }
    })

    // 关闭任务表单
    taskModelWrap.addEventListener('click', (e)=>{
        if (e.target == e.currentTarget || e.target == taskFormCannalBtn){//这里不能直接添加submit事件，会导致taskFormStatus锁死在“Add”
            taskModelWrap.classList.remove('visible');
            render.taskFormStatus = "Add";
        }
    })

    //提交任务表单获取任务信息
    taskForm.addEventListener('submit', (e)=>{

        e.preventDefault();
        

        //添加状态时候的任务表单
        if (render.taskFormStatus == "Add"){

            const data = Object.fromEntries(new FormData(taskForm));
            const newTask = new Task(
                data.title,
                data.describe,
                startOfDay(data.date ? parse(data.date, 'yyyy-MM-dd', new Date()) : new Date()),
                data.importance,
                render.currentItem.id
            )

            render.currentItem.tasks.push(newTask);//添加任务到item数组中

            render.addTask(newTask);

            //通过dom中card的id和当前item的id找到对应计数器并改变
            render.itemBox.querySelector(`[data-id="${render.currentItem.id}"]`)
            .querySelector(".sidebarCardNum")
            .innerHTML = render.currentItem.tasks.length;

            render.renewSelectorAllNum();

            //有重复可以想办法放到外面
            //修改今天计数器
            if (isEqual(startOfDay(newTask.date), render.currentDate)){
                render.selectorTodayNum++;  
                render.selectorToday.querySelector(".selectorToday>p").innerHTML = render.selectorTodayNum;
            }

            //修改重要计数器
            if (newTask.importance == "high"){
                render.selectorImportantNum++;
                render.selectorImportant.querySelector(".selectorImportant>p").innerHTML = render.selectorImportantNum;
            }
    
        }


        //修改状态时候的任务表单
        //可以再存储一个currentCard提升性能，但是提升不大,这里直接全部刷新
        if (render.taskFormStatus == "Change"){

            const data = Object.fromEntries(new FormData(taskForm));

            render.currentTask.title = data.title;
            render.currentTask.describe = data.describe;
            render.currentTask.date = startOfDay(data.date ? parse(data.date, 'yyyy-MM-dd', new Date()) : new Date());
            render.currentTask.importance = data.importance;

            render.taskBox.innerHTML = "";

            if (typeof render.currentItem != "string"){
                render.renderTasks(render.currentItem);
            }
            else{
                render.renderSelector(render.currentItem);
            }

            //修改今天计数器
            if (isEqual(startOfDay(render.currentTask.date), render.currentDate)){
                render.selectorTodayNum++;  
                render.selectorToday.querySelector(".selectorToday>p").innerHTML = render.selectorTodayNum;
            }

            //修改重要计数器
            if (render.currentTask.importance == "high"){
                render.selectorImportantNum++;
                render.selectorImportant.querySelector(".selectorImportant>p").innerHTML = render.selectorImportantNum;
            }

            taskModelWrap.classList.remove('visible');
            render.taskFormStatus = "Add";
        }
    })
}

function addItem (){
    const openItemFormBtn = document.querySelector(".addItemBtn");
    const itemModelWrap = document.querySelector(".itemModelWrap");
    const itemFormCannalBtn = document.querySelector(".itemFormCannalBtn");
    const itemForm =document.querySelector(".itemForm");

    // 打开项目表单
    openItemFormBtn.addEventListener('click', () => {
        itemModelWrap.classList.add('visible');
    })

    // 关闭项目表单
    itemModelWrap.addEventListener('click', (e)=>{
        if (e.target == e.currentTarget || e.target == itemFormCannalBtn){
            itemModelWrap.classList.remove('visible');
        }
    })

    //提交项目表单获取任务信息
    itemForm.addEventListener('submit', (e)=>{
        e.preventDefault();

        const data = Object.fromEntries(new FormData(itemForm));

        const newItem = new Item(
            data.title,
            data.color
        )

        allItems.items.push(newItem);

        render.addItem(newItem);

        render.removeCurrentItemActive();
        render.currentItem = newItem;
        render.addCurrentItemActive();

        render.taskBox.innerHTML = "";//创建新项目时直接清空
        render.renderTasks(newItem);
        render.headerItemName.textContent = newItem.name;

        itemModelWrap.classList.remove('visible');

    })
}

function defaultSet (){
    // localStorage.clear()

    //页面卸载时候的行为
    window.addEventListener('beforeunload', (e)=>{
        localStorage.setItem('items', JSON.stringify(render.itemsArray.items));
    })

    //页面加载时候的行为
    window.addEventListener('load', (e)=>{
        const savedItems = JSON.parse(localStorage.getItem('items'));

        //如果有储存数据
        if (savedItems && savedItems.length > 0){
            //对每一个item进行初始化
            savedItems.forEach((itemData) =>{
            const item = new Item(itemData.name, itemData.color);
            item.tasks = itemData.tasks.map(taskData => new Task(taskData.title, taskData.describe, taskData.date, taskData.importance, item.id, taskData.status));
            render.addItem(item);
            render.itemsArray.items.push(item);
            });

            render.currentItem = 'ALL';
            render.addCurrentItemActive();
            render.renderSelector('ALL');

            //更新今天选择器的计数器
            render.selectorTodayNum = render.itemsArray.items
            .map(item => item.tasks)
            .flat()
            .filter(task => isEqual(startOfDay(task.date), render.currentDate)).length;
            render.selectorToday.querySelector(".selectorToday>p").innerHTML = render.selectorTodayNum;
            
            //更新重要选择器的计数器
            render.selectorImportantNum = render.itemsArray.items
            .map(item => item.tasks)
            .flat()
            .filter(task => task.importance == "high").length;
            render.selectorImportant.querySelector(".selectorImportant>p").innerHTML = render.selectorImportantNum;

            //更新完成选择器的计数器
            render.selectorDoneNum = render.itemsArray.items
            .map(item => item.tasks)
            .flat()
            .filter(task => task.status).length;
            render.selectorDone.querySelector(".selectorDone>p").innerHTML = render.selectorDoneNum;

            render.renewSelectorAllNum();
        }

        //如果没有加载数据
        else{
            console.log("没有储存数据，正在创建默认项目和任务");

            const defaultItem = new Item("默认项目", "black");
            const defaultTask = new Task("默认任务", "四处点击试试吧!", startOfDay(new Date()), "low", defaultItem.id);

            defaultItem.tasks.push(defaultTask);
            render.itemsArray.items.push(defaultItem);

            render.addItem(defaultItem);
            render.addTask(defaultTask);

            render.currentItem = defaultItem;
            render.currentTask = defaultTask;
            render.addCurrentItemActive();
            render.selectorTodayNum = 1;
        }

    })
}

function selector (){
    render.selectorAll.addEventListener("click", ()=>{
        render.removeCurrentItemActive();
        render.taskBox.innerHTML = "";
        render.currentItem = "ALL";
        render.addCurrentItemActive();
        render.renderSelector("ALL");
        render.headerItemName.textContent = "所有";
    })

    render.selectorToday.addEventListener("click", ()=>{
        render.removeCurrentItemActive();
        render.taskBox.innerHTML = "";
        render.currentItem = "TODAY";
        render.addCurrentItemActive();
        render.renderSelector("TODAY");
        render.headerItemName.textContent = "今天";
    })

    render.selectorDone.addEventListener("click", ()=>{
        render.removeCurrentItemActive();
        render.taskBox.innerHTML = "";
        render.currentItem = "DONE";
        render.addCurrentItemActive();
        render.renderSelector("DONE");
        render.headerItemName.textContent = "已完成";
    })

    render.selectorImportant.addEventListener("click", ()=>{
        render.removeCurrentItemActive();
        render.taskBox.innerHTML = "";
        render.currentItem = "IMPORTANT";
        render.addCurrentItemActive();
        render.renderSelector("IMPORTANT");
        render.headerItemName.textContent = "重要";
    })
}


//如果在这里规定事件在render应用会触发交叉应用问题，所以直接写到render里
// function addDeleteBtnEvent (deleteBtn, deleteBox){
//     deleteBtn.addEventListener('click', (e)=>{
//         deleteBox.remove();       
//     })
// }
// export {addDeleteBtnEvent};


// current现在指向被点击的item，应该让current在指向的item被删除时自动切换到固定的选择器如'所有'里面
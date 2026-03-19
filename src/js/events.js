//events.js

import { Render } from "../js/render.js";
import { Task, Item, Items } from "../js/task.js";
import { format, parse , isEqual} from "date-fns";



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
                parse(data.date, 'yyyy-MM-dd', new Date()),
                data.importance,
                render.currentItem.id
            )

            console.log(newTask.date);

            render.currentItem.tasks.push(newTask);//添加任务到item数组中

            render.addTask(newTask);

            //通过dom中card的id和当前item的id找到对应计数器并改变
            render.itemBox.querySelector(`[data-id="${render.currentItem.id}"]`)
            .querySelector(".sidebarCardNum")
            .innerHTML = render.currentItem.tasks.length;
            //后续可以打包成render的内部函数
            render.selectorAll.querySelector(".selectorAll>p").innerHTML = render.itemsArray.items
            .map(item => item.tasks)
            .flat().length;

            //修改今天计数器
            if (isEqual(newTask.date, render.currentDate)){

                render.selectorTodayNum++;  
                render.selectorToday.querySelector(".selectorToday>p").innerHTML = render.selectorTodayNum;
            }
    
        }


        //修改状态时候的任务表单
        //可以再存储一个currentCard提升性能，但是提升不大,这里直接全部刷新
        if (render.taskFormStatus == "Change"){

            const data = Object.fromEntries(new FormData(taskForm));

            render.currentTask.title = data.title;
            render.currentTask.describe = data.describe;
            render.currentTask.date = data.date;
            render.currentTask.importance = data.importance;

            render.taskBox.innerHTML = "";
            render.renderTasks(render.currentItem);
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

    const defaultItem = new Item("默认项目", "black");
    const defaultTask = new Task("默认任务", "四处点击试试吧!", parse("2026-03-17", 'yyyy-MM-dd', new Date()), "low", defaultItem.id);

    defaultItem.tasks.push(defaultTask);
    render.itemsArray.items.push(defaultItem);

    render.addItem(defaultItem);
    render.addTask(defaultTask);

    render.currentItem = defaultItem;
    render.currentTask = defaultTask;
    render.addCurrentItemActive();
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

}


//如果在这里规定事件在render应用会触发交叉应用问题，所以直接写到render里
// function addDeleteBtnEvent (deleteBtn, deleteBox){
//     deleteBtn.addEventListener('click', (e)=>{
//         deleteBox.remove();       
//     })
// }
// export {addDeleteBtnEvent};


// current现在指向被点击的item，应该让current在指向的item被删除时自动切换到固定的选择器如'所有'里面
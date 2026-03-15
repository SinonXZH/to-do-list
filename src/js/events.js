//events.js

import {Render} from "../js/render.js";
import {Task, Item, Items} from "../js/task.js";


//currentItem储存在render中
const allItems = new Items();
const render = new Render(allItems);


export function InitEvents (){
    addTask();
    addItem();
}

function addTask (){
    const openTaskFormBtn = document.querySelector(".headerAddTaskBtn");
    const taskModelWrap = document.querySelector(".taskModelWrap");
    const taskFormCannalBtn = document.querySelector(".taskFormCannalBtn");
    const taskFormSubmitBtn = document.querySelector(".taskFormSubmitBtn");
    const taskForm = document.querySelector(".taskForm");
    

    // 打开任务表单
    openTaskFormBtn.addEventListener('click', () => {
        taskModelWrap.classList.add('visible');
    })

    // 关闭任务表单
    taskModelWrap.addEventListener('click', (e)=>{
        if (e.target == e.currentTarget || e.target == taskFormCannalBtn){
            taskModelWrap.classList.remove('visible');
        }
    })

    //提交任务表单获取任务信息
    taskForm.addEventListener('submit', (e)=>{
        e.preventDefault();

        const data = Object.fromEntries(new FormData(taskForm));

        const newTask = new Task(
            data.title,
            data.describe,
            data.date,
            data.importance,
        )

        render.currentItem.tasks.push(newTask);//添加任务到item数组中

        render.addTask(newTask);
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

        render.currentItem = newItem;

        render.renderTasks(newItem);

        itemModelWrap.classList.remove('visible');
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
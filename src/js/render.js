export class Render{
    addTask(task, fatherBox){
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
                    <p class="taskData">${task.data}</p>
                </div>
            </div>
        </div>
        <div class="taskChangeBtnBox">
            <div class="taskChangeBtn"></div>
            <div class="taskDeleteBtn"></div>
        </div>
        `

        fatherBox.appendChild(card);
    }

    addItem (item, fatherBox){
        const card = document.createElement("div");
        card.className = "sidebarItemCard"

        card.innerHTML = `
        <span style="color: ${item.color};">#</span>
        <h2>To-do-list</h2>
        <p class="sidebarCardNum">${item.tasks.length}</p>
        `

        fatherBox.appendChild(card);
    }

    clearBox (box){
        box.innerHTML = "";
    }

    renderTasks(item, fatherBox){
        item.tasks.forEach(e => {
            this.addTask(e, fatherBox);
        });
    }
}
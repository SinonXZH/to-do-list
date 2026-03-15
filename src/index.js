// index.js
import "./css/styles.css";
import "./css/reset.css";
import "./css/responsive.css";

import {Render} from "./js/render.js";
import {Task, Item, Items} from "./js/task.js";
import {InitEvents} from "./js/events.js";

const taskBox = document.querySelector("main");
const itemBox = document.querySelector(".sidebarItemBox");

const text = new Task("默认任务", "点击试试吧", 3.14, "high");
const render = new Render;
render.addTask(text, taskBox);

InitEvents();
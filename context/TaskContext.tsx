'use client'
import { StatusEnum, TaskType } from "@/lib/types";
import {  createContext, useContext, useState } from "react";

interface TodoListContext {
    tasks: TaskType[],
    editTask: (task: TaskType) => void,
    deleteTask: (id: string) => void,
    addTask: (task: TaskType) => void,
    doneTask: (id:string,status:StatusEnum) => void,
}

const ContextTodoList = createContext<TodoListContext | null>(null)

export function TaskProvider({ children }: { children: React.ReactNode }) {
    const [tasks, setTasks] = useState<TaskType[]>([]);

    const addTask = (task: TaskType) =>
        setTasks(prev => [...prev, task]);

    const editTask = (task: TaskType) =>{
        console.log('editing:', task);
    console.log('tasks:', tasks);
        setTasks(prev => prev.map(t => t.id === task.id ? task : t));
    }


    const deleteTask = (id: string) =>
        setTasks(prev => prev.filter(t => t.id !== id));

const doneTask = (id: string, status: StatusEnum) => 
    setTasks(prev => prev.map(task => 
        task.id === id ? { 
            ...task, 
            status: status === StatusEnum.DONE ? StatusEnum.TODO : StatusEnum.DONE 
        } : task
    ))
    return (
        <ContextTodoList.Provider value={{ tasks, addTask, editTask, deleteTask ,doneTask}}>
    { children }
    </ContextTodoList.Provider>
    );
     
}


export function useContextTodoList() {
    const cnt = useContext(ContextTodoList)
    if (!cnt) throw Error('THERE IS NOT ANY CONTEXT')
    return cnt
}
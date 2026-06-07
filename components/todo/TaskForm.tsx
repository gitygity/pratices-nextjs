'use client'
import { useContextTodoList } from '@/context/TaskContext';
import { StatusEnum, TaskType } from '@/lib/types';
import { useRouter } from 'next/navigation';
import React, { ChangeEvent, ChangeEventHandler, useEffect, useState } from 'react';

interface TaskFormProps {
    type: 'edit' | 'add',
    task?: TaskType,
};

function TaskForm({ type, task }: TaskFormProps) {
    const initioalTask:TaskType={
        id:'0',
        title:'',
        status: StatusEnum.TODO,
    }
    const [tempTask, setTempTask] = useState<TaskType>(initioalTask)
    const isEdit = type === 'edit';

const router=useRouter()
    const {addTask,editTask}=useContextTodoList()
    const handleEdit = () => {
        console.log('tempTask',tempTask)
        editTask(tempTask as TaskType); router.back()  }
    const handleAdd = () => {addTask(tempTask as TaskType); router.back() }

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setTempTask((prev) => ({ ...prev as TaskType, [name]: value }))
    }

    useEffect(() => {
        if (isEdit &&  task) {
            setTempTask(task as TaskType);
        }
    }, [type, task]);


    return (
        <div>
            <label >title
                <input type='text' name='title' onChange={handleChange} value={tempTask?.title} />
            </label>
            <label >id<input type='number' readOnly={isEdit} name='id' onChange={handleChange} value={tempTask?.id} /></label>

            <button onClick={isEdit ? handleEdit : handleAdd}>{isEdit?"edit":'add'}</button>
        </div>
    );
};

export default TaskForm;

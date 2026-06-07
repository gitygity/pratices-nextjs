'use client'
import { StatusEnum, TaskType } from '@/lib/types';
import  { useState } from 'react';


interface TaskProps extends TaskType {
    onTick:(id:string,status:StatusEnum)=>void
    onDelete:(id:string)=>void
    onEdit:(id:string)=>void
};

function Task({ status,title,id,onTick,onDelete,onEdit}: TaskProps) {

 const isChecked = status === StatusEnum.DONE;

    const getClassStatus=(status:StatusEnum)=>{
    const statusClassColorObj = {
        [StatusEnum.DELETED]: 'bg-red-500',
        [StatusEnum.INPROGRESS]: 'bg-blue-500',
        [StatusEnum.TODO]: 'bg-gray-500',
        [StatusEnum.DONE]: 'bg-green-500'
    }
       return statusClassColorObj[status]||'bg-gray-500'
    }
    const getClassTitle=(status:StatusEnum)=>{
    const statusClassColorObj = {
        [StatusEnum.DELETED]: 'text-red-500 line-through',
        [StatusEnum.INPROGRESS]: 'text-blue-500 font-bold',
        [StatusEnum.TODO]: 'text-gray-500',
        [StatusEnum.DONE]: 'text-gray-500 line-through'
    }
       return statusClassColorObj[status]||'bg-gray-500'
    }



const handleCheck=()=>{
    onTick(id,status)
}

    return (
        <div role='button' className='flex justify-between'>
            <span className={` ${getClassTitle(status)}`}>{title}</span>
            <span className={`w-2 h-1  rounded ${getClassStatus(status)}`}></span>
            <div className='flex'>
               
                <label>done <input type='checkbox' checked={isChecked} onChange={handleCheck}/></label>
                <button className='border mx-2' aria-label='delete task' onClick={()=>onDelete(id)}>delete</button>
                <button className='border mx-2' aria-label='edit task' onClick={()=>onEdit(id)}>edit</button>
            </div>
        </div>
    );
};

export default Task;

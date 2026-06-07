'use client'


import Task from "./Task";
import { useContextTodoList } from "@/context/TaskContext";
import { StatusEnum } from "@/lib/types";
import { useRouter } from "next/navigation";



interface ListTaskProps {

};

function TaskList({ }: ListTaskProps) {
const {deleteTask,doneTask,tasks}=useContextTodoList()
const router=useRouter()
  const handleTick = (id: string, status: StatusEnum) => {
    doneTask(id, status);
}

    const handleDelete = (id: string) => {
        deleteTask(id)
    }

    const handleEdit = (id: string) => {
        const task=tasks.filter(item=>item.id===id)[0]
        console.log('task to edit:', task) 
       router.push(`/todo/edit/${id}?title=${task.title}&status=${task.status}`)
    }


    return (
        <div className='flex flex-col'>
            <button onClick={()=>router.push('/todo/add')}>add Task</button>
            {tasks.length==0 && <div>empty state</div>}
            {tasks.map((task) => (
                <Task key={task.id} onDelete={handleDelete} onEdit={handleEdit} onTick={handleTick} {...task} />
            ))}
        </div>
    );
};

export default TaskList;

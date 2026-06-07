'use client'
import TaskForm from '@/components/todo/TaskForm';
import { StatusEnum } from '@/lib/types';
import { SearchParams } from 'next/dist/server/request/search-params';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useMemo } from 'react';

interface EditModalpageProps {
 
}

function EditModalpage({}: EditModalpageProps) {
  const router=useRouter()
  const params = useParams();
    const searchParams = useSearchParams();
const task = useMemo(() => ({
    id: params.id as string,
    title: searchParams.get('title') as string,
    status: searchParams.get('status') as unknown as StatusEnum,
}), [params.id, searchParams]);
  
  return (<div onClick={()=>router.back()} className='w-full h-full bg-black/50 fixed z-50 flex items-center justify-center'>    <div 
                className="w-1/2 h-1/2 bg-amber-200 rounded-xl p-6"
                onClick={(e) => e.stopPropagation()} // ← کلیک داخل نبنده
            >
                <TaskForm task={task}  type="edit" />
            </div></div>
     
  );
};

export default EditModalpage;

'use client'
import TaskForm from '@/components/todo/TaskForm';
import { useRouter } from 'next/navigation';

function AddModalPage() {
    const router = useRouter();

    return (
        // backdrop
        <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
            onClick={() => router.back()} // ← کلیک بیرون میبنده
        >
            {/* محتوای مدال */}
            <div 
                className="w-1/2 h-1/2 bg-amber-200 rounded-xl p-6"
                onClick={(e) => e.stopPropagation()} // ← کلیک داخل نبنده
            >
                <TaskForm type="add" />
            </div>
        </div>
    );
}

export default AddModalPage;
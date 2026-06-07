import TaskForm from '@/components/todo/TaskForm';


interface AddpageProps{}
function Addpage({}: AddpageProps) {
  return (
      <TaskForm type='add' />
  );
};

export default Addpage;

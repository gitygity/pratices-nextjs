import TaskForm from '@/components/todo/TaskForm';


interface EditpageProps{}
function Editpage({}: EditpageProps) {
  return (
      <TaskForm type='edit' />
  );
};

export default Editpage;

import { TaskProvider } from "@/context/TaskContext";


interface TodoLayoutProps{
children:React.ReactNode,
modal:React.ReactNode,
}
export default function TodoLayout({children,modal}:TodoLayoutProps){
return (<TaskProvider>{children}{modal}</TaskProvider>)

}
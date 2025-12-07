import { useState, useEffect} from "react";
import "./App.css";
import toast from 'react-hot-toast';

function App() {
  const [text , setText] = useState("");
  const [tasks , setTasks] = useState([]);

  useEffect(() => {

    const saved = JSON.parse(localStorage.getItem("todos") || "[]" ) 
    setTasks(saved);
    
  }, []);

  useEffect(() => {

    localStorage.setItem("todos" , JSON.stringify(tasks))
    
  }, [tasks]);


function handleCLick(){
  if(text.trim()!=""){
  const newTask = {
        id: Date.now(), 
        text: text.trim(),
        completed: false
      };
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks)
    setText("");
    toast.success("Task Added!")

    }else{
    toast.error("Input field is empty!")
  }
}

const handleDelete = (id) => {

  const updatedTasks = tasks.filter(task => task.id !== id);

  setTasks(updatedTasks)

  toast.success("Task Deleted!")

}

const handleComplete = (id) => {
  const updatedTasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );

  setTasks(updatedTasks);  
  toast.success("Task updated!");
};


  return (
    <div className=" bg-amber-100 flex flex-col justify-center items-center gap-2 h-screen">

        <h1 className="text-3xl font-bold">Todo App</h1>

      <div className= "">


        <input  className="border-2 border-black p-3 rounded w-64 focus:outline-none focus:ring-2 focus:ring-blue-400 m-5"
          type="text" 
          value={text}
          placeholder="Input Task" 
          onChange={(e)=>setText(e.target.value)}
          />


        <button
          type="Submit"
          onClick={handleCLick}
           className="bg-white hover:bg-blue-600 text-black p-3 w-30 rounded shadow"
        >
          Add Task
        </button>
      </div>

      <div className="">

        {tasks.length === 0 ?

        (
          <p>No tasks Pending</p>
        ) :

        (

          tasks.map((task)=>(

            <div
            key={task.id}
            className="flex justify-between items-center bg-white p-2 mb-2 rounded shadow"

            >
              <span 
              className={`flex-1 p-5 ${task.completed ? "line-through text-green-600" : ""}`}
              >
                {task.text}
              </span>

              <button
                className="bg-green-500 text-white px-2 py-1 mr-2 rounded"
                onClick={() => handleComplete(task.id)}
              >
                {task.completed ? "Undo" : "Complete"}
              </button>
              <button
                className="bg-red-500 text-white px-2 py-1 rounded"
                onClick={() => handleDelete(task.id)}
              >
                Delete
              </button>

            </div>




















          ))






        )
        
      
      
      
      }













      </div>

      
       
    </div>
  );
}

export default App;

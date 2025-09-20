import { useState, useEffect } from 'react'
import Navbar from './assets/components/Navbar'
import { v4 as uuidv4 } from 'uuid';


function App() {

  const [text, setText] = useState("");
  const [todo, setTodo] = useState([]);
  const [showFinished, setShowFinished] = useState(true)


  useEffect(() => {
    let todoString = localStorage.getItem("todo");
    if (todoString) {
      let todo = JSON.parse(localStorage.getItem("todo"));
      setTodo(todo);
    }
  }, [])


  const saveToLocalStorage = () => {
    localStorage.setItem("todo", JSON.stringify(todo));
  }

  const handleAdd = () => {
    setTodo([...todo, { id: uuidv4(), text, isCompleted: false }]);
    setText("");
    saveToLocalStorage();
  }

  const handleChange = (e) => {
    setText(e.target.value);
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todo.findIndex(item => {
      return item.id === id;
    })
    let newTodo = [...todo];
    newTodo[index].isCompleted = !newTodo[index].isCompleted;
    setTodo(newTodo)
    saveToLocalStorage();
  }

  const handleDelete = (e, id) => {
    let newTodo = todo.filter(item => {
      return item.id !== id;
    });
    setTodo(newTodo);
    saveToLocalStorage();
  }

  const handleEdit = (e, id) => {
    let t = todo.filter(item => {
      return item.id === id;
    });
    setText(t[0].text);
    let newTodo = todo.filter(item => {
      return item.id !== id;
    });
    setTodo(newTodo);
    saveToLocalStorage();
  }

  const handleFinished = () => {
    setShowFinished(!showFinished);
  }




  return (
    <>
      <Navbar />
      <div className='mx-auto my-5 p-5 rounded-xl bg-violet-100 min-h-[80vh] md:max-w-1/2 max-w-9/10'>
        <h1 className='font-bold text-xl text-center'>iTask - Manage your todos at one place</h1>
        <div className="addTodo my-10">
          <h2 className='text-lg font-bold'>Add a Todo</h2>
          <div className='flex'>
            <input onChange={handleChange} value={text} className='bg-white w-full rounded-md' type="text" />
            <button onClick={handleAdd} disabled={text.length < 3} className='bg-violet-800 disabled:bg-violet-600 hover:bg-violet-900 py-1 px-2 mx-6 rounded-md text-sm font-bold text-white'>Add</button>
          </div>
        </div>
        <input onChange={handleFinished} id='hello' type="checkbox" checked={showFinished} /> <span>Show Finished</span>
        <h2 className='text-lg font-bold'>Your Toods</h2>
        <div className="todo w-full">
          {todo.length === 0 && <div className="m-5 text-gray-500">No todos added yet!</div>}
          {todo.map(item => {
            return (showFinished || !item.isCompleted) && <div key={item.id} className="flex justify-between xl:w-2/3 my-3">
              <div className='flex gap-6'>
                <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} />
                <div className={item.isCompleted ? "line-through" : ""}>{item.text}</div>
              </div>
              <div className="btns flex">
                <button onClick={(e) => { handleEdit(e, item.id) }} className='bg-violet-800 hover:bg-violet-900 py-1 px-2 mx-1 rounded-md text-sm font-bold text-white'>Edit</button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-violet-800 hover:bg-violet-900 py-1 px-2 mx-1 rounded-md text-sm font-bold text-white'>Delete</button>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
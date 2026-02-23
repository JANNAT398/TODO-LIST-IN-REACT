// import { useState } from "react"


// function App() {
// let [taskList,setTaskList]=useState([])
// let[task,setTask]=useState('')
// let [editIndex,setEditIndex]=useState(null)
// let handleChange = (e)=>{
//   setTask(e.target.value)
// }
// let handleClick = () =>{
//   let arr=[...taskList]
//   arr.push(task)
//   setTaskList(arr)
//   setTask("")
// }
// let handleUpdate = () =>{
//   let arr=[...taskList]
//   arr[editIndex]=task
//   setTaskList(arr)
//   setTask("")
//   setEditIndex(null)
// }
// let handleDelete = (id) =>{
//   console.log(id)
// let arr=[...taskList]
// arr.splice(id,1)
// setTaskList(arr)
// }
// let handleEdit = (index) => {
//   setTask(taskList[index]) 
//   setEditIndex(index) 
// }
//   return (
//     <>
//       <input onChange={handleChange} type="text"  value={task}/>
//       {editIndex===null 
//  ? <button onClick={handleClick}>Submit</button>
//  : <button onClick={handleUpdate}>Update</button>
// }
//       <ol>
//       {taskList.map((item, index) => (
//           <li>
//             {item}
//             <button onClick={() => handleDelete(index)}>Delete</button>
//             <button onClick={() => handleEdit(index)}>Edit</button>
//           </li>
//         ))}
//       </ol>
//     </>
//   )
// }

// export default App

  



// import React, { useState } from 'react'

// function App (){
//   let [taskList,setTaskList]=useState([])
//   let [task,setTask]=useState('')
//   let[isEditTrue,setIsEditTrue]=useState(false)
//   let [updateIndex,setUpdateIndex]=useState('')

//   let handleChane =(e)=>{
//     setTask(e.target.value)
//   }

//   let handleClick = () =>{
//     let arr=[...taskList]
//     arr.push(task)
//     setTaskList(arr)
//     setTask('')
//   }

//   let handleUpdate = () =>{
//     let arr=[...taskList]
//     arr[updateIndex] = task  
//     setTaskList(arr)
//     setTask('')
//     setIsEditTrue(false)     
//   }

//   let handleDelete =(id) =>{
//     let arr=[...taskList]
//     arr.splice(id,1)
//     setTaskList(arr)
//   }

//   let handleEdit = (item,index) =>{
//     setTask(item)
//     setIsEditTrue(true)
//     setUpdateIndex(index)
//   }

//   return (
//     <>
//       <input onChange={handleChane} type="text" value={task} />

//       {isEditTrue?
//         <button onClick={handleUpdate}>Update</button>
//         :
//         <button onClick={handleClick}>Submit</button>
//       }

//       <ol>
//         {taskList.map((item,index)=>(
//           <li>
//             {item}
//             <button onClick={() => handleDelete(index)}>Delete</button>
//             <button onClick={() => handleEdit(item,index)}>Edit</button>
//           </li>
//         ))}
//       </ol>
//     </>
//   )
// }

// export default App






import React, { useState } from 'react'

function App (){
  let [taskList,setTaskList]=useState([])
  let [task,setTask]=useState("")
  let [updateIndex,setUpdateIndex]=useState('')
  let [isEditTrue,setIsEditTrue]=useState(false)
  let handleChange = (e) =>{
  setTask(e.target.value)
  }
  let handleKey = (e) =>{
    if(e.key === "Enter")
      isEditTrue ? handleUpdate() : handleClick() 
  }
  let handleClick = () =>{
    if(!task.trim()) return 
    // let arr=[...taskList]
    // arr.push(task)
    // setTaskList(prev =>[...prev, task])
    setTaskList([...taskList, task])
    setTask('')
  }
  let handleEdit = (item,index)=>{
    setTask(item)
   setUpdateIndex(index)
   setIsEditTrue(true)
  }
  let handleUpdate = () =>{
    let arr=[...taskList]
    arr[updateIndex]=task
    setTaskList(arr)
    setTask('')
    setIsEditTrue(false)
    setUpdateIndex('')

  }
  let handleDelete = (index) =>{
    let arr=[...taskList]
    arr.splice(index,1)
    setTaskList(arr)
  }
 
  return (
    <>
    <input onChange={handleChange} 
    type="text" 
    value={task}
    onKeyDown={handleKey}
    />
    {isEditTrue ?
     <button onClick={handleUpdate}>Update</button>
     :
     <button onClick={handleClick}>submit</button>
  }

    <ol>
      {taskList.map((item,index)=>(
       <li key={index}>{item}
       <button onClick={()=>handleEdit(item,index)}>Edit</button>
       <button onClick={()=>handleDelete(index)}>Delete</button>
        </li>
      ))}
    </ol>
    </>
  )
}

export default App
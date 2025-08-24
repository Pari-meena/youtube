"use client";
import React,{useState} from 'react';

const page =()=>
{
  const [title,setTitle] = useState("");
  const [desc,setDesc] =useState("");
  const [Main,setMain]= useState([]);
const  SubmitHandler=(e)=>
  {
    e.preventDefault();
    console.log(title);
    setMain([...Main,{title,desc}])
    setTitle("");
    setDesc("");
  }
  const DeleteHandler=(i)=>
  {
   let copytask = [...Main];
   copytask.splice(i,1)
   setMain(copytask) 
  }
  let renderTask =<h2>No task Available</h2>
  if(Main.length>0)
  {
  renderTask= Main.map((t,i)=>
  {
    return <>
    <li key={i}>
    <div>
      <h5>
        {t.title}
      </h5>
      <h6>
        {t.desc}
      </h6>
    </div>
    <button onClick={()=>
      {
        DeleteHandler(i)
    }} className='bg-red-400 text-white px-4 py-2 rounded font-bold'>DELETE</button>
    </li>
    
    </>
  })
}
  return(
<>
<div className='bg-gradient-to-r from-blue-500 to-purple-600 p-8 text-center'>
  <h1 className ='m-8 px-4 py-2 text-3xl'>Pari's todolist</h1>
  <form onSubmit={SubmitHandler}>
  <input 
  type="text"
  placeholder='Enter your Task' 
  value ={title}
  onChange={(e)=>
  {
    setTitle(e.target.value)
  }
  }
className='text-2xl border-black p-4 rounded-2xl mx-2'/>
    <input
  type="text"
  value ={desc}
  onChange={(e)=>
  {setDesc(e.target.value)}}
  placeholder='Enter your Description' className='text-2xl border-black p-4 rounded-2xl'/>
  <button type="submit" className='border rounded-3xl px-4 py-2 m-2'>
  Add
</button>
  </form>
  <hr/>
<div className='p-8 bg-slate-200'>
  <ul>
    {renderTask}
  </ul>
</div>
</div>
</>  )
}

export default page;
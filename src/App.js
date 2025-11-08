import { useState } from 'react';
import './App.css';

function App() {

  // const[firstName,setFirstName]=useState('');
  // const[lastName,setLastName]=useState('');

  // function firstNameHandler(event){
  //   setFirstName(event.target.value);
  // }
  // function lastNameHandler(event){
  //   setLastName(event.target.value);
  // }
  const [formData,setFormData]=useState({firstName:"",lastName:"",email:"",comments:"",isVisible:true,mode:"",favcar:""});
  // console.log(formData)
  function changeHandler(event){
    const {name,value,checked,type}=event.target;
    setFormData((formData)=>{
        return (
          {
            ...formData,[name]:type==="checkbox" ? checked:value
          }
        );
        
    })
  }
  function submitHandler(event){
      event.preventDefault();
      console.log("Printing Final Data:");

      console.log(formData);
  }
  return (
    <div>
      <form onSubmit={submitHandler}>
        <input type='text' placeholder='first name' name='firstName' onChange={changeHandler}></input>
        <br></br>
        <br></br>
        <input type='text' placeholder='last name' name='lastName' onChange={changeHandler}></input>
        <br></br>
        <br></br>
        <input type='email' placeholder='Email' name='email' onChange={changeHandler}></input>
        <br></br>
        <br></br>
        <input placeholder='Enter comments' name='comments' value={formData.comments} onChange={changeHandler}></input>
        <br></br>
        <br></br>
        <input type='checkbox' name='isVisible' checked={formData.isVisible} onChange={changeHandler} id="isVisible"></input>
        <label htmlFor='isVisible'>Am I visible</label>

        <fieldset>
          <legend> Mode: </legend>

          <input type='radio' name='mode' id='Online-Mod' value="Online-Mod" onChange={changeHandler} checked={formData.mode==="Online-Mod"} ></input>
          <label htmlFor='Online-Mod'>Online-Mod</label>

          <input type='radio' name='mode' id='Offline-Mod' value="Offline-Mod" onChange={changeHandler} checked={formData.mode==="Offline-Mod"} ></input>
          <label htmlFor='Offline-Mod'>Offline-Mod</label>

        </fieldset>

        <label htmlFor='favcar'>Your FavCar </label>
        <select name='favcar' onChange={changeHandler} value={formData.favcar} id="favcar">
          <option value="Baleno">Baleno</option>
          <option value="Shift">Shift</option>
          <option value="labvergini">labvergini</option>

        </select>
        <button >Submit</button>
      </form>
    </div>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import './StudentAttendance.css';

function StudentAttendance() {

const TOTAL_DAYS = 100;

const [students, setStudents] = useState([]);
const [search, setSearch] = useState("");

const [name, setName] = useState("");
const [roll, setRoll] = useState("");
const [email, setEmail] = useState("");
const [phone, setPhone] = useState("");

const [editId, setEditId] = useState(null);



useEffect(() => {

const saved =
JSON.parse(
localStorage.getItem("students")
);

if(saved){

setStudents(saved);

}

},[]);



useEffect(()=>{

localStorage.setItem(

"students",

JSON.stringify(students)

);

},[students]);




const clearForm = ()=>{

setName("");
setRoll("");
setEmail("");
setPhone("");

setEditId(null);

}





const addStudent = ()=>{


if(

!name ||

!roll ||

!email ||

!phone

){

alert("Fill all details");

return;

}




const newStudent = {

id:Date.now(),

name,

rollNumber:roll,

email,

phone,

attended:0,

lastAttendance:null

};




setStudents([


...students,

newStudent


]);


clearForm();

}





const updateStudent = ()=>{


setStudents(


students.map(student=>{


if(student.id===editId){


return{


...student,


name,

rollNumber:roll,

email,

phone


}


}


return student;



})


);



clearForm();



}






const editStudent=(student)=>{


setEditId(student.id);

setName(student.name);

setRoll(student.rollNumber);

setEmail(student.email);

setPhone(student.phone);


}






const deleteStudent=(id)=>{


setStudents(


students.filter(


student=>student.id!==id


)

)



}






const isToday = (date)=>{


if(!date) return false;



const today = new Date();


const previous = new Date(date);



return (


today.getDate()===previous.getDate()


&&


today.getMonth()===previous.getMonth()



&&



today.getFullYear()

===

previous.getFullYear()


);


}







const markAttendance=(id)=>{


setStudents(


students.map(student=>{


if(student.id!==id)

return student;




if(

isToday(

student.lastAttendance

)

){

alert(


"Attendance already marked today"

);


return student;


}




return{


...student,

attended:

student.attended+1,


lastAttendance:

new Date()


};



})

)



}






const percentage=(student)=>{


return (

(student.attended/TOTAL_DAYS)

*100

).toFixed(1);


}





const status=(student)=>{


const p=percentage(student);



if(p>=75)

return "Eligible";


if(p>=65)

return "Condonation";


if(p>=50)

return "Need Improvement";


return "Detained";


}






const fee=(student)=>{


const p=percentage(student);



if(p>=75)

return 0;



if(p>=65)

return 500;



if(p>=50)

return 1000;



return "Detained";


}







const filteredStudents=


students.filter(student=>

student.name

.toLowerCase()

.includes(

search.toLowerCase()

)

);






const exportCSV = ()=>{


let csv =

"Name,Roll,Email,Phone,Attendance\n";



students.forEach(student=>{


csv+=


`${student.name},

${student.rollNumber},

${student.email},

${student.phone},

${student.attended}\n`


})



const blob =

new Blob(

[csv],

{type:'text/csv'}

);



const url =

window.URL.createObjectURL(blob);



const a=

document.createElement('a');



a.href=url;


a.download="students.csv";


a.click();


}
return (

<div className="student-container">


<header>

<h1>Attendance Tracker Dashboard</h1>

</header>



<div className="cards">


<div className="card">

<h3>Total Students</h3>

<h2>{students.length}</h2>

</div>



<div className="card">

<h3>Eligible</h3>

<h2>

{

students.filter(

s=>status(s)==="Eligible"

).length

}

</h2>

</div>




<div className="card">

<h3>Condonation</h3>

<h2>

{

students.filter(

s=>status(s)==="Condonation"

).length

}

</h2>

</div>




<div className="card">

<h3>Detained</h3>

<h2>

{

students.filter(

s=>status(s)==="Detained"

).length

}

</h2>

</div>


</div>






<div className="form-container">


<h2>

{

editId

?

"Edit Student"

:

"Add Student"

}

</h2>



<input

placeholder="Name"

value={name}

onChange={(e)=>setName(e.target.value)}

/>



<input

placeholder="Roll Number"

value={roll}

onChange={(e)=>setRoll(e.target.value)}

/>



<input

placeholder="Email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>



<input

placeholder="Phone"

value={phone}

onChange={(e)=>setPhone(e.target.value)}

/>





{


editId



?



<button


onClick={updateStudent}


>

Update


</button>




:



<button


onClick={addStudent}


>


Add Student


</button>



}




<button


onClick={clearForm}


>


Clear


</button>



</div>





<div className="toolbar">



<input


placeholder="Search Student"


value={search}



onChange={(e)=>

setSearch(

e.target.value

)

}



/>



<button


onClick={exportCSV}



>


Export CSV


</button>



</div>






<table>



<thead>



<tr>


<th>Name</th>


<th>Roll</th>


<th>Email</th>


<th>Phone</th>


<th>Attendance</th>


<th>Status</th>


<th>Fee</th>


<th>Last Marked</th>


<th>Actions</th>


</tr>



</thead>




<tbody>



{

filteredStudents.map(student=>(


<tr


key={student.id}


>



<td>

{student.name}

</td>




<td>

{student.rollNumber}

</td>




<td>

{student.email}

</td>




<td>

{student.phone}

</td>




<td>


{


student.attended


}


/

100


<br/>



{


percentage(student)


}

%




</td>





<td>



<span


className={`badge


${status(student)}`}


>



{


status(student)


}


</span>



</td>





<td>


₹{


fee(student)


}



</td>





<td>



{


student.lastAttendance



?



new Date(


student.lastAttendance


).toLocaleDateString()



:



"Never"



}



</td>






<td>





<button


onClick={()=>


markAttendance(

student.id

)

}


>


Present


</button>





<button


onClick={()=>


editStudent(

student

)

}


>



Edit


</button>






<button


onClick={()=>


deleteStudent(

student.id

)

}


>



Delete


</button>




</td>




</tr>

))


}



</tbody>



</table>






<footer>


<p>


Developed by


Gayathri pannala


</p>


</footer>





</div>


);
}
export default StudentAttendance;
import {useFormik} from 'formik';
import * as Yup from 'yup';
import{useEffect} from 'react';

function Student(){
    var Student=useFormik({
        initialValues:{
            fullname:"",
            email:"",
            age:"",
            Adhaar:"",
        },
        validationSchema:Yup.object({
fullname:Yup.string().required("full name is mandatory").min(3),
email:Yup.string().required("email is mandatory").email("invalid email format"),
age:Yup.string().required("age is mandatory").min(1).max(2),
Adhaar:Yup.string().required("Adhaar is mandatory").length(12,"adhaar must be only 12 digits"),
        }),
        
        onSubmit:()=>{
            console.log(Student);
        },
    });

useEffect(()=>{
Student.setValues({
    fullname:"Anushka",
    email:"anushka@example.com",
    age:"21",
    Adhaar:"1234567890",
    gender:"female"
})
    },[]);
    return(
        <div>
            <h1>Student Form</h1>
                  <p>{JSON.stringify(Student)}</p>


            <form onSubmit={Student.handleSubmit}>
            
                <label>Full Name:</label>
                <input type="text" name="fullname" onChange={Student.handleChange} onBlur={Student.handleBlur}/>
                <b>{Student?.touched.fullname&&Student?.errors?.fullname&&(
                    <>
                    <br/>
                    {Student?.errors.fullname}
                    </>
                )}
                </b>
                <br/>
                <label>Email:</label>
                <input type="email" name="email"onChange={Student.handleChange} onBlur={Student.handleBlur}/>
                <b>
                {Student?.touched.email&&Student?.errors?.email&&(
                    <>
                    <br/>
                    {Student?.errors.email}
                    </>
                )}
                </b>
                <br/>
                <label>Age:</label>
                <input type="text" name="age" onChange={Student.handleChange} onBlur={Student.handleBlur}/>
                <b>
                {Student?.touched.age&&Student?.errors?.age&&(
                    <>
                    <br/>                    {Student?.errors.age}
                    </>
                )}
                </b>
                <br/>
                <label>Adhaar:</label>
                <input type="text" name="Adhaar" onChange={Student.handleChange} onBlur={Student.handleBlur}/>
                <b>
                {Student?.touched.Adhaar&&Student?.errors?.Adhaar&&(
                    <>
                    <br/>                    {Student?.errors.Adhaar}
                    </>
                )}
                </b>
                <br/>
                <label>Gender:</label>
                <input type="radio" name="gender" value="male" onChange={Student.handleChange}/>Male
                <input type="radio" name="gender"value="Female" onChange={Student.handleChange}/>Female
                <input type="radio" name="gender" value="other" onChange={Student.handleChange}/>Others
                <br/>
                <br/>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}
export default Student;
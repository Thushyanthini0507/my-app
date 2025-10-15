// function StudentProfile(){
//         const fname = "Thusi";
//         const lname = "Rasan";
//         const email = "thusi@gmail.com";
//         const age = 24;
//         const ispresent = false;
      

//         return (
//           <>
//             <div>
//               <h2>Name : {fname.toUpperCase()}</h2>
//               <h2>Email: {email}</h2>
//               <h2>Age : {age + 1}</h2>
//               <h2>Status: {ispresent ? "present" : "absent"}</h2>
//               <h2>
//                 Full Name: {fname} {lname}
//               </h2>
//               <h2>
//                 Name With Inial: {lname.charAt().toLocaleUpperCase()} . {fname}
//               </h2>
//             </div>
//           </>
//         );
//       }

//       export default StudentProfile








// props


function StudentProfile({ name, email = "unknown", isPresent = false }) {
  return (
    <>
      <div className="profile-container">
        <h4>Name: {name}</h4>
        <h5>Email: {email}</h5>
        <p>Status: {isPresent ? "Present" : "Absent"}</p>
      </div>
    </>
  );
}

export default StudentProfile;
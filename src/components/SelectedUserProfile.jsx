import { fetchHandler } from '@/utils/Api';
import { GET_ALL_USERS_PROFILE, USER_PROFILES_UPDATE } from '@/utils/Endpoint';
import { Button, Card, Input, Typography } from '@material-tailwind/react';

import React, { useEffect, useState } from 'react'
import { useLoader } from "@/context/LoaderContext";
import toast from 'react-hot-toast';

const SelectedUserProfile = ({id,}) => {
const {setLoader} = useLoader()
const [users,setUsers] = useState()
const [selectedUser, setSelectedUser] = useState(
//     {
//     question1: { question: "What is your favorite color?..", answer: "Blue" },
//     question2: { question: "What is your dream job?", answer: "Software Engineer" },
//     question3: { question: "Do you like traveling?", answer: "Yes" },
//     question4: { question: "What is your hobby?", answer: "Reading books" },
//     question5: { question: "What motivates you?", answer: "Success" },
//     question6: { question: "What is your biggest fear?", answer: "Failure" },
//     question7: { question: "What is your favorite movie?", answer: "Inception" },
//     question8: { question: "What is your favorite food?", answer: "Pizza" },
//     question9: { question: "Do you play any sports?", answer: "Yes, football" },
//     category: "67d96590d33ea9e7b973e3b6",
//     createdAt: "2025-03-19T09:50:47.339Z",
//     updatedAt: "2025-03-19T10:18:24.341Z",
//     totalRemark: 10,
//     userId: "6788d6c2ef9535988c4dcf27",
//     __v: 0,
//     _id: "67da9377f4c1463975d9a4e5"
//   }
)
      // Fetch users data
      const getData = async () => {
        try {
          // const response = await axios.get(GET_ALL_USERS_PROFILE);
          const response = await fetchHandler(`${GET_ALL_USERS_PROFILE}/${id}`, "", false, setLoader, "GET");
          setUsers(response?.data?.profile || []);
          setSelectedUser(response?.data?.profile);
        } catch (error) {
          console.error("Error fetching users:", error);
        } finally {
    
        }
      };
      useEffect(() => {
        getData()
        
      }, []);


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
          // const { name, email, phone, gender, preferred_language, nickname, mood, emotion, feeling, goal, experience, trauma, religion, religious } = selectedUser;
          const response = await fetchHandler(
            USER_PROFILES_UPDATE,
            { id: selectedUser._id, ...selectedUser },
            // { id: selectedUser._id, nickname, mood, emotion, feeling, goal, experience, trauma, religion, religious },
            true,
            setLoader,
            "PUT"
          );
          toast.success(response.data.message);
        //   setOpen(false);
        //   setUsers((prev) =>
        //     prev.map((user) => (user._id === selectedUser._id ? selectedUser : user))
        //   );
        } catch (error) {
          console.error("Error updating user:", error);
          toast.error("Failed to update user. Please try again.");
        }
      };

      
  const handleChange = (e, questionKey) => {
    const { value } = e.target;

    setSelectedUser((prev) => ({
      ...prev,
      [questionKey]: {
        ...prev[questionKey],
        answer: value, // Update only the answer field for the specific question
      },
    }));
  };

  return (
    <>
   {selectedUser &&
        <div className="w-full sm:w-1/2 mx-auto p-6 bg-white shadow-lg rounded-lg border border-gray-300 m-10">
        {/* <div className=" w-full mx-auto p-6 bg-white shadow-lg rounded-lg"> */}
<div className='flex justify-between'>
                    <h2 className="text-xl font-semibold mb-4"> Edit User Profile</h2> 
                    <span>

    Counselling Category : 
                    <span className="inline-block bg-gray-500 text-white text-sm font-medium px-3 py-3 m-2 rounded-full shadow-md">
      {selectedUser?.category?.name}
    </span>
                    </span>
</div>

        <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-4">
           {selectedUser?.question1 &&   <Input
                label={selectedUser?.question1?.question || ""}
                // label="Nickname"
                name="question1"
                value={selectedUser?.question1?.answer || ""}
                onChange={(event) => { handleChange(event, "question1") }}
                required
                />}
            
        {selectedUser?.question2 &&      <Input
                label={selectedUser?.question2?.question || ""}
                // label="Mood"
                name="question2"
                // value={selectedUser?.mood || ""}
                value={selectedUser?.question2?.answer || ""}
                onChange={(event) => { handleChange(event, "question2") }}
                required
              />}
             {selectedUser?.question3 && <Input
                label={selectedUser?.question3?.question || ""}
                // label="Emotion"
                name="question3"
                // value={selectedUser?.emotion || ""}
                value={selectedUser?.question3?.answer || ""}
                onChange={(event) => { handleChange(event, "question3") }}
                required
              /> }
           {selectedUser?.question4 &&   <Input
                label={selectedUser?.question4?.question || ""}
                // label="Feeling"
                name="question4"
                value={selectedUser?.question4?.answer || ""}
                // value={selectedUser?.feeling || ""}
                onChange={(event) => { handleChange(event, "question4") }}
                required
              />}
            {selectedUser?.question5 &&  <Input
                label={selectedUser?.question5?.question || ""}
                // label="Goal"
                name="question5"
                // value={selectedUser?.goal || ""}
                value={selectedUser?.question5?.answer || ""}
                onChange={(event) => { handleChange(event, "question5") }}
                required
              />}
           {selectedUser?.question6 &&   <Input
                label={selectedUser?.question6?.question || ""}
                // label="Experience"
                name="question6"
                value={selectedUser?.question6?.answer || ""}
                // value={selectedUser?.experience || ""}
                onChange={(event) => { handleChange(event, "question6") }}
                required
              />}
             {selectedUser?.question7 && <Input
                label={selectedUser?.question7?.question || ""}
                // label="Trauma"
                name="question7"
                value={selectedUser?.question7?.answer || ""}
                // value={selectedUser?.trauma || ""}
                onChange={(event) => { handleChange(event, "question7") }}
                required
              />}
            {selectedUser?.question8  &&  <Input
                label={selectedUser?.question8?.question || ""}
                // label="Religion"
                name="question8"
                value={selectedUser?.question8?.answer || ""}
                // value={selectedUser?.religion || ""}
                onChange={(event) => { handleChange(event, "question8") }}
                required
              />}
             {selectedUser?.question9 && <Input
                label={selectedUser?.question9?.question || ""}
                // label="Religious"
                name="question9"
                value={selectedUser?.question9?.answer || ""}
                // value={selectedUser?.religious || ""}
                onChange={(event) => { handleChange(event, "question9") }}
                required
              />}
             {selectedUser?.question10 && <Input
                label={selectedUser?.question10?.question || ""}
                // label="Religious"
                name="question10"
                value={selectedUser?.question10?.answer || ""}
                // value={selectedUser?.religious || ""}
                onChange={(event) => { handleChange(event, "question10") }}
                required
              />}
            </div>
          <div className='flex justify-end my-4'> 
            {/* <Button variant="text" onClick={() => setOpen(false)}>
              Cancel
            </Button> */}
            <Button type="submit" variant="gradient">
              Save
            </Button>
            
          </div>
        </form>
      {/* </Dialog> */}

    </div>
   }
    </>

  )
}

export default SelectedUserProfile
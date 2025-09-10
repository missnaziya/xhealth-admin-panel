import { fetchHandler } from '@/utils/Api';
import { GET_USER_COUNSELLING_CONTENT } from '@/utils/Endpoint';
import React, { useEffect, useState } from 'react'
import { useLoader } from "@/context/LoaderContext";
import { Input } from '@material-tailwind/react';


const CounsellingContent = ({id}) => {
    const [selectedUserCounsellingData,setSelectedUserCounsellingData] = useState()
    const {setLoader} = useLoader();
    const [selectedDay, setSelectedDay] = useState(null);
        const [selectedPlan, setSelectedPlan] = useState(null);
            const [selectedContent, setSelectedContent] = useState(null);

  const getCounsellingData = async (user) => {
    try {
      // const response = await axios.get(GET_ALL_USERS_PROFILE);
      const response = await fetchHandler(`${GET_USER_COUNSELLING_CONTENT}/${id}`, "", false, setLoader, "GET");
      console.log("response", response);
      
      setSelectedUserCounsellingData(response?.data?.counsellingContent);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
    }
  };


    useEffect(()=>{
        getCounsellingData();
    },[])


    const handleDayClick = (idx) => {
        setSelectedDay(selectedDay === idx ? null : idx); // Toggle day selection
        setSelectedPlan(null); // Reset plan selection when changing day
    };

    const handlePlanClick = (idx) => {
        setSelectedPlan(selectedPlan === idx ? null : idx); // Toggle plan selection
    };

    const handleDayContent = (contentIdx) => {
        // setSelectedDay(selectedDay === idx ? null : idx); // Toggle day selection
        setSelectedContent(selectedContent === contentIdx ? null : contentIdx); // Toggle day selection
        // setSelectedPlan(null); // Reset plan selection when changing day
    };
  return (
  <>
   {true &&
        <div className="w-full sm:w-1/2 mx-auto p-6 bg-white shadow-lg rounded-lg border border-gray-300 m-10">
        {/* <div className=" w-full mx-auto p-6 bg-white shadow-lg rounded-lg"> */}
<div className='flex justify-between'>
                    <h2 className="text-xl font-semibold mb-4">User Counselling Content</h2> 
            
</div>

          <div className="max-h-[80vh] overflow-y-auto p-2">

                            <div className="flex flex-col gap-4">
                                {/* Name input */}
                                {/* <Input
                        label="Category"
                        name="name"
                        value={newContent?.name || ""}
                        onChange={handleNewChange}
                        required
                    /> */}

                                {/* Dropdown for Category Name */}
                                {/* <div className="relative">
                                    <label className="text-sm font-semibold">Content Category Name</label>
                                    <select
                                        name="name"
                                        // value={newContent?.name || ""}
                                        onChange={handleChange}
                                        className="w-full p-2 border border-gray-300 rounded bg-white"
                                        required
                                    >

                                        <option value="" disabled>Select Category here </option>
                                        {categories?.map((category, i) => (
                                            <option key={i} value={category.name}>
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                </div> */}


                                {/* Dropdown for Status */}
                                {/* <div className="relative">
                                    <label htmlFor="status" className="text-sm font-semibold">Status:</label>
                                    <select
                                        name="status"
                                        value={newContent?.status}
                                        onChange={handleChange}
                                        // value={newContentStatus}
                                        // onChange={(e)=>{newContentStatus(e.target.value)}}
                                        className="w-full p-2 border border-gray-300 rounded bg-white"
                                    // required
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                </div> */}







                                <div className="flex flex-col gap-2">
                                    {selectedUserCounsellingData?.content?.map((contentItem, dayIdx) => (
                                        <div key={dayIdx} className="border p-2 cursor-pointer">
                                            {/* Day Button */}
                                            <div
                                                className="font-bold border-b pb-1 flex justify-between"
                                                onClick={() => handleDayClick(dayIdx)}
                                            >
                                                Day {dayIdx + 1}
                                     
{!contentItem?.review &&     <svg viewBox="0 0 15 15" height={20} fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="evenodd" clip-rule="evenodd" d="M0 7.5C0 3.35786 3.35786 0 7.5 0C11.6421 0 15 3.35786 15 7.5C15 11.6421 11.6421 15 7.5 15C3.35786 15 0 11.6421 0 7.5ZM7.0718 10.7106L11.3905 5.31232L10.6096 4.68762L6.92825 9.2893L4.32012 7.11586L3.67993 7.88408L7.0718 10.7106Z" fill="#000000"></path> </g></svg>}

                                            </div>

                                            {/* Show Content Only When Clicked */}
                                            
                                            {selectedDay === dayIdx && (
                <>

                                                <div className="mt-2 flex flex-col gap-2">
                                                    <Input
                                                    readOnly
                                                        label={`Title ${dayIdx + 1}`}
                                                        name={`title_${dayIdx}`}
                                                        value={contentItem?.title || ""}
                                                        onChange={(e) => handleContentChange(e, dayIdx, -1, "title")}
                                                        required
                                                    />
                                                    <div className="mt-2 flex flex-col gap-2">
                                                        <strong>Status..</strong>
                                                        <select
                                                            value={contentItem.status || ""}
                                                            onChange={(e) => handleStatusChange(e, dayIdx)}
                                                            className="w-full p-2 border border-gray-300 rounded bg-white"
                                                            required
                                                        >
                                                            <option value="" disabled>Select Plan Type</option>
                                                            <option value="active">Active</option>
                                                            <option value="inactive">Inactive</option>
                                                        </select>
                                                    </div>


                                                    {/* Plans List */}
                                                    {contentItem?.plan?.map((planItem, planIdx) => (
    <>

                                                        <div key={planIdx} className="border p-2 cursor-pointer">
                                                            {/* Plan Button */}
                                                            <div
                                                                className="font-semibold border-b pb-1 flex justify-between "
                                                                onClick={() => handlePlanClick(planIdx)}
                                                            >
                                                                Plan {planIdx + 1}

                                                             
                                                            </div>

                                                            {/* Show Plan Content Only When Clicked */}
                                                            {selectedPlan === planIdx && (
                                                                <div className="mt-2 flex flex-col gap-2">
                                                                    <div className="mb-2">
                                                                        <strong>Plan Title:</strong>
                                                                        <Input
                                                                            value={planItem.title || ""}
                                                                            onChange={(e) => handleContentChange(e, dayIdx, planIdx, "title")}
                                                                            placeholder="Enter Plan Title"
                                                                            required
                                                                        />
                                                                    </div>
                                                                    <div className="mb-2">
                                                                        <strong>Name:</strong>
                                                                        <Input
                                                                            value={planItem.name || ""}
                                                                            onChange={(e) => handleContentChange(e, dayIdx, planIdx, "name")}
                                                                            placeholder="Enter Plan Name"
                                                                            required
                                                                        />
                                                                    </div>
                                                                    <div className="mb-2">
                                                                        {/* 
                                                            <strong>Type:</strong>
                                                            <Input
                                                                value={planItem.type || ""}
                                                                onChange={(e) => handleContentChange(e, dayIdx, planIdx, "type")}
                                                                placeholder="Enter Plan Type"
                                                            /> */}

                                                                    </div>
                                                                    <div className="mb-2">
                                                                        <strong>Type:  </strong>
                                                                        <select
                                                                            value={planItem.type}
                                                                            onChange={(e) => handleContentChange(e, dayIdx, planIdx, "type")}
                                                                            className="w-full p-2 border border-gray-300 rounded bg-white"
                                                                            required
                                                                        >
                                                                            <option disabled value="video" >Video</option>
                                                                            <option dis value="audio">Audio</option>
                                                                            <option value="text">text</option>
                                                                            {/* <option value="paragraph">Paragraph</option>
        <option value="list">List</option> */}
                                                                        </select>
                                                                    </div>

                                                                    <div className="mb-2">
                                                                        <strong>Content:</strong>
                                                                        {planItem?.content?.map((content,contentIdx)=>(
                                                                            <>
                                                                            <div>

                                                                            <div key={contentIdx} className="border p-2 cursor-pointer">
                                            {/* content Button */}
                                            <div
                                                className="font-bold border-b pb-1 flex justify-between"
                                                // onClick={() => handleDayClick(dayIdx)}
                                                onClick={() => handleDayContent(contentIdx)}
                                            >
                                                content {contentIdx + 1}
                                              
                                            </div>
                                            {selectedContent === contentIdx && (
                                                <div className="mt-2 flex flex-col gap-2">
                                                                          <strong>TextType:-</strong>
                                                                         <select
                                                                            value={content.textType}
                                                                            // onChange={(e) => handleContentChange(e, dayIdx, planIdx, "type")}
                                                                            onChange={(e) =>{console.log("valuee",e, dayIdx, planIdx, contentIdx, e.target.value); handlePlanContentChange(e, dayIdx, planIdx, contentIdx)}}
                                                                            className="w-full p-2 border border-gray-300 rounded bg-white"
                                                                            required
                                                                        >
                                                                            <option value="paragraph" >Paragraph</option>
                                                                            <option value="list">List</option>
                                                                            {/* <option value="paragraph">Paragraph</option>
        <option value="list">List</option> */}
                                                                        </select>
                                                                            {/* <Input
                                                                                value={content.textType || ""}
                                                                                // create this handler
                                                                                onChange={(e) => handlePlanContentChange(e, dayIdx, planIdx, contentIdx)}
                                                                                // onChange={(e) => handlePlanContentChange()}
                                                                                placeholder="Enter Plan Content"
                                                                                multiline
                                                                                required
                                                                            /> */}
                                                                                {content?.data?.map((data,dataIdx)=>(
                                                                                    <><div className='border border-gray-300 p-2' key={dataIdx}>
                                                                                              <strong>Key:-</strong>

         

                                                                             <Input
                                                                                value={data.key || ""}
                                                                                // create this handler
                                                                                // onChange={(e) => handlePlanContentChange(e, dayIdx, planIdx, contentIdx)}
                                                                                onChange={(e) => handlePlanContentChange(e, dayIdx, planIdx, contentIdx, dataIdx, true)}
                                                                                // onChange={(e) => handlePlanContentChange()}
                                                                                placeholder="Enter Plan Content"
                                                                                multiline
                                                                                required
                                                                            />        
                                                                                    <strong>Values:-</strong>
                                                                                   {data.value.map((val,i)=>(
                                                                                    <>
                                                                                    <div>
                                                                                    <Input
                                                                                value={val|| ""}
                                                                                // create this handler
                                                                                // onChange={(e) => handlePlanContentChange(e, dayIdx, planIdx, contentIdx)}
                                                                                onChange={(e) => handlePlanContentChange(e, dayIdx, planIdx, contentIdx, dataIdx, false)}
                                                                                // onChange={(e) => handlePlanContentChange()}
                                                                                placeholder="Enter Plan Content"
                                                                                multiline
                                                                                required
                                                                            />
                                                                              
                                                                                    </div>
                                                                                    </>
                                                                                   ))}
                                                                                    </div>
                                                                                    </>))}
                                                                    </div>)}
                                            </div>

                                                                            </div>
                                                                            </>
                                                                        ))}
                                                                         
                                                                    </div>
                                                                    <div className="mb-2">
                                                                        <strong>Duration:</strong>
                                                                        <Input
                                                                        readOnly
                                                                            value={planItem.duration || ""}
                                                                            onChange={(e) => handleContentChange(e, dayIdx, planIdx, "duration")}
                                                                            placeholder="Enter Duration"
                                                                            required
                                                                        />




                                                                    </div>

<div>

                                                                    <strong>Image:</strong>
                                                                    <div className="relative flex items-center space-y-2">
  {/* Uploaded Image */}
  {planItem.image && (
    <div className="relative w-32 h-32">
      <img
        src={planItem.image}
        alt="Uploaded"
        className="w-full h-full object-cover rounded-lg shadow-md"
      />

 
    </div>
  )}

  {/* Show Upload Button When No Image is Uploaded */}
  {!planItem.image && (
    <button className="relative bg-purple-500 text-white p-2 rounded-full shadow-md">
      <input
        type="file"
        accept="image/*"
        className="absolute inset-0 opacity-0 cursor-pointer"
        onChange={(e) => handleImageChange(e, dayIdx, planIdx)}
      />

      {/* Upload Icon */}
      <svg viewBox="0 0 24 24" height={24} width={24} fill="white" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.2647 15.9377L12.5473 14.2346C11.758 13.4519 11.3633 13.0605 10.9089 12.9137C10.5092 12.7845 10.079 12.7845 9.67922 12.9137C9.22485 13.0605 8.83017 13.4519 8.04082 14.2346L4.04193 18.2622M14.2647 15.9377L14.606 15.5991C15.412 14.7999 15.8149 14.4003 16.2773 14.2545C16.6839 14.1262 17.1208 14.1312 17.5244 14.2688C17.9832 14.4253 18.3769 14.834 19.1642 15.6515L20 16.5001M14.2647 15.9377L18.22 19.9628M18.22 19.9628C17.8703 20 17.4213 20 16.8 20H7.2C6.07989 20 5.51984 20 5.09202 19.782C4.7157 19.5903 4.40973 19.2843 4.21799 18.908C4.12583 18.7271 4.07264 18.5226 4.04193 18.2622M18.22 19.9628C18.5007 19.9329 18.7175 19.8791 18.908 19.782C19.2843 19.5903 19.5903 19.2843 19.782 18.908C20 18.4802 20 17.9201 20 16.8V13M11 4H7.2C6.07989 4 5.51984 4 5.09202 4.21799C4.7157 4.40973 4.40973 4.71569 4.21799 5.09202C4 5.51984 4 6.0799 4 7.2V16.8C4 17.4466 4 17.9066 4.04193 18.2622M18 9V6M18 6V3M18 6H21M18 6H15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  )}
</div>
</div>


                                                                </div>
                                                            )}
                                                        </div>
                    
    </>
                                                    ))}
                                             
                                                </div>
                                                
                </>
                                            )}
                                        </div>
                                    ))}

                                       {/* Add New Day Button */}

                                </div>
                            </div>
                        </div>


      {/* </Dialog> */}

    </div>
   }
    </>
  )
}

export default CounsellingContent
import { fetchHandler } from '@/utils/Api';
import { GET_ALL_CATEGORIES, UPDATE_CONTENT } from '@/utils/Endpoint';
import { Avatar, Button, Dialog, DialogBody, DialogFooter, DialogHeader, Input } from '@material-tailwind/react'
import React, { useEffect, useState } from 'react'
import { useLoader } from "@/context/LoaderContext";
import toast from 'react-hot-toast';
import { CameraIcon } from '@heroicons/react/24/solid';
import imageCompression from "browser-image-compression";

const EditContent = ({ open, setOpen, selectedProfile, setSelectedProfile }) => {

    const { setLoader } = useLoader();
    const [categories, setCategories] = useState()
    const [selectedDay, setSelectedDay] = useState(null);
    const [selectedContent, setSelectedContent] = useState(null);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [defaultImage, setDefaultImage] = useState("/img/placeholderBg.png")

    const getCategories = async () => {
        try {
            const response = await fetchHandler(GET_ALL_CATEGORIES, "", false, setLoader, "GET");


            setCategories(response?.data?.data || []);
        } catch (error) {
            console.error("Error fetching users:", error);
        }
    }

    useEffect(() => {
        getCategories();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log("selectedProfile._id", selectedProfile._id);
            const url = `${UPDATE_CONTENT}/${selectedProfile._id}`

            const { category, content, status } = selectedProfile;
            const response = await fetchHandler(
                url,
                { id: selectedProfile._id, category, content, status },
                true,
                setLoader,
                "PUT"
            );
            toast.success(response.data.message);
            setProfiles((prev) =>
                prev.map((profile) => (profile._id === selectedProfile._id ? selectedProfile : profile))
            );
        } catch (error) {
            console.error("Error updating profile:", error?.response?.data?.message);

        } finally {
            setOpen(false);
        }
    };


    const handleChange = (e) => {
        const { name, value } = e.target;

        setSelectedProfile((prev) => ({ ...prev, [name]: value }));
    };






    const handleStatusChange = (e, dayIdx) => {
        const { value } = e.target;

        // Log the value to check what you're updating
        console.log("value", value);
        console.log("selectedProfile", selectedProfile);

        // Update the status of the content item at the specified index (dayIdx)
        setSelectedProfile((prev) => {
            const updatedContent = [...prev.content]; // Make a copy of the content array
            updatedContent[dayIdx] = {
                ...updatedContent[dayIdx], // Spread the content item
                status: value, // Update the status
            };

            return { ...prev, content: updatedContent }; // Return the updated selectedProfile with updated content
        });
    };



    const handleContentChange = (e, dayIdx, planIdx, field) => {
        const { value } = e.target;
        const updatedContent = [...selectedProfile.content];

        if (planIdx === -1) {
            updatedContent[dayIdx][field] = value; // Day title change
        } else {
            updatedContent[dayIdx].plan[planIdx][field] = value; // Plan field change
        }

        setSelectedProfile({ ...selectedProfile, content: updatedContent });
    };



    const handlePlanContentChange = (
        e,
        dayIdx,
        planIdx,
        contentIdx,
        dataIdx = null,
        isKey = false,
        isTextType = false,
        valueIndex = 0
    ) => {
        const { value } = e.target;

        setSelectedProfile((prevProfile) => ({
            ...prevProfile,
            content: prevProfile.content.map((day, dIdx) =>
                dIdx === dayIdx
                    ? {
                        ...day,
                        plan: day.plan.map((plan, pIdx) =>
                            pIdx === planIdx
                                ? {
                                    ...plan,
                                    content: plan.content.map((item, cIdx) => {
                                        if (cIdx !== contentIdx) return item;

                                        // ✅ Update textType
                                        if (isTextType) {
                                            return {
                                                ...item,
                                                textType: value,
                                            };
                                        }

                                        // ✅ Update key or value
                                        const updatedData = item.data.map((data, dIdx) => {
                                            if (dIdx !== dataIdx) return data;

                                            if (isKey) {
                                                return {
                                                    ...data,
                                                    key: value,
                                                };
                                            } else {
                                                const updatedValues = [...data.value];
                                                updatedValues[valueIndex] = value;
                                                return {
                                                    ...data,
                                                    value: updatedValues,
                                                };
                                            }
                                        });

                                        return {
                                            ...item,
                                            data: updatedData,
                                        };
                                    }),
                                }
                                : plan
                        ),
                    }
                    : day
            ),
        }));
    };

    const handleAddValue = (dayIdx, planIdx, contentIdx, dataIdx) => {
        setSelectedProfile((prevProfile) => ({
            ...prevProfile,
            content: prevProfile.content.map((day, dIdx) =>
                dIdx === dayIdx
                    ? {
                        ...day,
                        plan: day.plan.map((plan, pIdx) =>
                            pIdx === planIdx
                                ? {
                                    ...plan,
                                    content: plan.content.map((item, cIdx) =>
                                        cIdx === contentIdx
                                            ? {
                                                ...item,
                                                data: item.data.map((data, dIdx2) =>
                                                    dIdx2 === dataIdx
                                                        ? {
                                                            ...data,
                                                            value: [...data.value, ""],
                                                        }
                                                        : data
                                                ),
                                            }
                                            : item
                                    ),
                                }
                                : plan
                        ),
                    }
                    : day
            ),
        }));
    };
    const handleRemoveValue = (dayIdx, planIdx, contentIdx, dataIdx, valueIndex) => {
        setSelectedProfile((prevProfile) => ({
            ...prevProfile,
            content: prevProfile.content.map((day, dIdx) =>
                dIdx === dayIdx
                    ? {
                        ...day,
                        plan: day.plan.map((plan, pIdx) =>
                            pIdx === planIdx
                                ? {
                                    ...plan,
                                    content: plan.content.map((item, cIdx) =>
                                        cIdx === contentIdx
                                            ? {
                                                ...item,
                                                data: item.data.map((data, dIdx2) =>
                                                    dIdx2 === dataIdx
                                                        ? {
                                                            ...data,
                                                            value: data.value.filter((_, i) => i !== valueIndex),
                                                        }
                                                        : data
                                                ),
                                            }
                                            : item
                                    ),
                                }
                                : plan
                        ),
                    }
                    : day
            ),
        }));
    };





    const handleDayClick = (idx) => {
        setSelectedDay(selectedDay === idx ? null : idx); // Toggle day selection
        setSelectedPlan(null); // Reset plan selection when changing day
    };

    const handleDayContent = (contentIdx) => {
        // setSelectedDay(selectedDay === idx ? null : idx); // Toggle day selection
        setSelectedContent(selectedContent === contentIdx ? null : contentIdx); // Toggle day selection
        // setSelectedPlan(null); // Reset plan selection when changing day
    };

    const handlePlanClick = (idx) => {
        setSelectedPlan(selectedPlan === idx ? null : idx); // Toggle plan selection
    };










    const handleAddDay = (event) => {
        event.preventDefault()
        const newDay = {
            title: "",
            status: "",
            "plan": [
                {
                    "title": "",
                    "name": "",
                    "type": "",
                    "content": [
                        {
                            "textType": "",
                            "data": [
                                {
                                    "key": "",
                                    "value": [""]
                                }
                            ]
                        },

                    ],
                    "duration": "",
                    "image": ""
                },

            ],
        };
        setSelectedProfile((prevProfile) => ({
            ...prevProfile,
            content: [...(prevProfile.content || []), newDay]
        }));
    };

    const handleAddPlan = (event, dayIdx) => {
        event.preventDefault()
        const newPlan = {
            title: "",
            name: "",
            type: "video",
            content: [],
            duration: ""
        };

        setSelectedProfile((prevProfile) => {
            const updatedContent = [...prevProfile.content];
            updatedContent[dayIdx].plan.push(newPlan);
            return { ...prevProfile, content: updatedContent };
        });
    };

    const handleRemovePlan = (event, dayIdx, planIdx) => {
        event.preventDefault();
        setSelectedProfile(prevProfile => ({
            ...prevProfile,
            content: prevProfile.content.map((day, dIdx) =>
                dIdx === dayIdx
                    ? { ...day, plan: day.plan.filter((_, pIdx) => pIdx !== planIdx) }
                    : day
            )
        }));
    };


    const handleRemoveDay = (event, dayIdx) => {
        event.preventDefault();
        setSelectedProfile(prevProfile => ({
            ...prevProfile,
            content: prevProfile.content.filter((_, dIdx) => dIdx !== dayIdx)
        }));
    };
    const handleAddContentToPlan = (event, dayIdx, planIdx) => {
        event.preventDefault()
        setSelectedProfile(prevState => {
            const updatedProfile = { ...prevState };

            // Ensure the content array exists in the selected plan
            if (!updatedProfile.content[dayIdx].plan[planIdx].content) {
                updatedProfile.content[dayIdx].plan[planIdx].content = [];
            }

            // Add a new content structure with default values
            updatedProfile.content[dayIdx].plan[planIdx].content.push({
                textType: "paragraph", // Default text type
                data: [{
                    key: "", // Default key
                    value: [""] // Default value array
                }]
            });

            return updatedProfile;
        });
    };

    const handleRemoveContentFromPlan = (event, dayIdx, planIdx, contentIdx) => {
        event.preventDefault();
        setSelectedProfile(prevProfile => {
            const updatedProfile = { ...prevProfile };

            // Ensure content exists before modifying
            if (updatedProfile.content[dayIdx]?.plan[planIdx]?.content) {
                updatedProfile.content[dayIdx].plan[planIdx].content =
                    updatedProfile.content[dayIdx].plan[planIdx].content.filter((_, idx) => idx !== contentIdx);
            }

            return updatedProfile;
        });
    };


    const handleImageChange = async (e, dayIdx, planIdx) => {
        const file = e.target.files[0]; // Get selected file
        console.log("file", file);

        if (file) {
            try {
                // Compression options
                const options = {
                    maxSizeMB: 1,
                    maxWidthOrHeight: 800,
                    useWebWorker: true,
                };

                // Compress image
                const compressedFile = await imageCompression(file, options);
                const reader = new FileReader();

                reader.onloadend = () => {
                    const compressedBase64 = reader.result; // Get compressed image in base64
                    setImagePreview(compressedBase64); // Update preview

                    const updatedContent = [...selectedProfile.content];

                    if (planIdx === -1) {
                        updatedContent[dayIdx].image = compressedBase64; // Update day's image
                    } else {
                        updatedContent[dayIdx].plan[planIdx].image = compressedBase64; // Update plan's image
                    }

                    // Update the selected profile
                    setSelectedProfile({ ...selectedProfile, content: updatedContent });
                };

                reader.readAsDataURL(compressedFile); // Convert to base64
            } catch (error) {
                console.error("Error compressing image:", error);
            }
        }
    };


    const placeholderImage = "/img/user.jpg";

    return (
        <div>        {/* Popup for editing user */}
            <Dialog open={open} handler={setOpen}>
                <DialogHeader>Edit Content</DialogHeader>
                <form onSubmit={handleSubmit}>
                    <DialogBody>
                        <div className="max-h-[80vh] overflow-y-auto p-2">

                            <div className="flex flex-col gap-4">


                                {/* Dropdown for Category Name */}
                                <div className="relative">
                                    <label className="text-sm font-semibold">Content Category Name</label>
                                    <select
                                        name="name"
                                        value={selectedProfile?.name || ""}
                                        onChange={handleChange}
                                        className="w-full p-2 border border-gray-300 rounded bg-white"
                                        required
                                    >
                                        {categories?.map((category, i) => (
                                            <option key={i} value={category.name}>
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>


                                {/* Dropdown for Status */}
                                <div className="relative">
                                    <label htmlFor="status" className="text-sm font-semibold">Status:</label>
                                    <select
                                        name="status"
                                        value={selectedProfile?.status}
                                        onChange={handleChange}
                                        // value={selectedProfileStatus}
                                        // onChange={(e)=>{selectedProfileStatus(e.target.value)}}
                                        className="w-full p-2 border border-gray-300 rounded bg-white"
                                    // required
                                    >
                                        {/* <option value="" disabled>Select Status</option> */}
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                </div>







                                <div className="flex flex-col gap-2">
                                    {selectedProfile?.content?.map((contentItem, dayIdx) => (
                                        <div key={dayIdx} className="border p-2 cursor-pointer">
                                            {/* Day Button */}
                                            <div
                                                className="font-bold border-b pb-1 flex justify-between"
                                                onClick={() => handleDayClick(dayIdx)}
                                            >
                                                Day {dayIdx + 1}
                                                <button
                                                    className="text-red-500 font-bold text-lg"
                                                    // onClick={(event) => handleRemoveDay(event,dayIdx, planIdx)} 
                                                    onClick={(event) => handleRemoveDay(event, dayIdx)}
                                                // onClick={(event) => {

                                                //     handleAddPlan(event,dayIdx);
                                                // }}
                                                >
                                                    x
                                                </button>
                                            </div>

                                            {/* Show Content Only When Clicked */}

                                            {selectedDay === dayIdx && (
                                                <>

                                                    <div className="mt-2 flex flex-col gap-2">
                                                        <Input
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

                                                                        <button
                                                                            className="text-red-500 font-bold text-lg"
                                                                            onClick={(event) => handleRemovePlan(event, dayIdx, planIdx)}

                                                                        >
                                                                            x
                                                                        </button>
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
                                                                                {planItem?.content?.map((content, contentIdx) => (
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
                                                                                                    <button
                                                                                                        className="text-red-500 font-bold text-lg"
                                                                                                        onClick={(event) => handleRemoveContentFromPlan(event, dayIdx, planIdx, contentIdx)}

                                                                                                    >
                                                                                                        x
                                                                                                    </button>
                                                                                                </div>
                                                                                                {selectedContent === contentIdx && (
                                                                                                    <div className="mt-2 flex flex-col gap-2">
                                                                                                        <strong>TextType:-</strong>
                                                                                                        {/* <select
                                                                            value={content.textType}
                                                                            // onChange={(e) => handleContentChange(e, dayIdx, planIdx, "type")}
                                                                            onChange={(e) => handlePlanContentChange(e, dayIdx, planIdx, contentIdx)}
                                                                            className="w-full p-2 border border-gray-300 rounded bg-white"
                                                                            required
                                                                            >
                                                                            <option value="paragraph" >Paragraph</option>
                                                                            <option value="list">List</option>
                                                                            
                                                                            </select> */}

                                                                                                        <select
                                                                                                            className="w-full p-2 border border-gray-300 rounded bg-white"
                                                                                                            value={content.textType}
                                                                                                            onChange={(e) => handlePlanContentChange(e, dayIdx, planIdx, contentIdx, null, null, true)}
                                                                                                        >
                                                                                                            <option value="paragraph">Paragraph</option>
                                                                                                            <option value="list">List</option>
                                                                                                        </select>
                                                                                                        {content?.data?.map((data, dataIdx) => (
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
                                                                                                                {/* {data.value.map((val,i)=>(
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
                                                                                   ))} */}
                                                                                                                {data.value.map((val, i) => (
                                                                                                                    <div key={i} className="flex items-center gap-2 mb-2">
                                                                                                                        <Input
                                                                                                                            value={val}
                                                                                                                            onChange={(e) =>
                                                                                                                                handlePlanContentChange(e, dayIdx, planIdx, contentIdx, dataIdx, false, false, i)
                                                                                                                            }
                                                                                                                            placeholder="Enter Value"
                                                                                                                            required
                                                                                                                        />
                                                                                                                        {/* {content.textType === "list" && ( */}
                                                                                                                        <button
                                                                                                                            type="button"
                                                                                                                            onClick={() => handleRemoveValue(dayIdx, planIdx, contentIdx, dataIdx, i)}
                                                                                                                            className="text-red-500 text-sm"
                                                                                                                        >
                                                                                                                            Remove
                                                                                                                        </button>
                                                                                                                        {/* )} */}
                                                                                                                    </div>
                                                                                                                ))}

                                                                                                                {/* ✅ Show Add Value Button only if textType is "list" */}
                                                                                                                {/* {content.textType === "list" && ( */}
                                                                                                                <button
                                                                                                                    type="button"
                                                                                                                    onClick={() => handleAddValue(dayIdx, planIdx, contentIdx, dataIdx)}
                                                                                                                    className=" p-2 bg-black text-white rounded-md font-bold"
                                                                                                                >
                                                                                                                    + Add Value
                                                                                                                </button>
                                                                                                                {/* )} */}

                                                                                                            </div>
                                                                                                            </>))}
                                                                                                    </div>)}
                                                                                            </div>

                                                                                        </div>
                                                                                    </>
                                                                                ))}
                                                                                <button
                                                                                    onClick={(event) => handleAddContentToPlan(event, dayIdx, planIdx)}
                                                                                    className="mt-4 p-2 bg-black text-white rounded-md font-bold"
                                                                                >
                                                                                    + Add Content
                                                                                </button>
                                                                            </div>
                                                                            <div className="mb-2">
                                                                                <strong>Duration:</strong>
                                                                                <Input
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
                                                                                    {/* {planItem.image && ( */}
                                                                                    <div className="relative w-32 h-32">
                                                                                        <img

                                                                                            required
                                                                                            src={planItem.image || defaultImage}
                                                                                            alt="Uploaded"
                                                                                            className="w-full h-full object-cover rounded-lg shadow-md"
                                                                                        />

                                                                                        {/* Upload Button (Bottom-Right Corner) */}
                                                                                        <button className="absolute bottom-1 right-1 bg-purple-500 text-white p-1 rounded-full shadow-md">
                                                                                            <input
                                                                                                type="file"
                                                                                                accept="image/*"
                                                                                                className="absolute inset-0 opacity-0 cursor-pointer"
                                                                                                onChange={(e) => handleImageChange(e, dayIdx, planIdx)}
                                                                                            />

                                                                                            {/* Upload Icon */}
                                                                                            <svg viewBox="0 0 24 24" height={20} width={20} fill="white" xmlns="http://www.w3.org/2000/svg">
                                                                                                <path d="M14.2647 15.9377L12.5473 14.2346C11.758 13.4519 11.3633 13.0605 10.9089 12.9137C10.5092 12.7845 10.079 12.7845 9.67922 12.9137C9.22485 13.0605 8.83017 13.4519 8.04082 14.2346L4.04193 18.2622M14.2647 15.9377L14.606 15.5991C15.412 14.7999 15.8149 14.4003 16.2773 14.2545C16.6839 14.1262 17.1208 14.1312 17.5244 14.2688C17.9832 14.4253 18.3769 14.834 19.1642 15.6515L20 16.5001M14.2647 15.9377L18.22 19.9628M18.22 19.9628C17.8703 20 17.4213 20 16.8 20H7.2C6.07989 20 5.51984 20 5.09202 19.782C4.7157 19.5903 4.40973 19.2843 4.21799 18.908C4.12583 18.7271 4.07264 18.5226 4.04193 18.2622M18.22 19.9628C18.5007 19.9329 18.7175 19.8791 18.908 19.782C19.2843 19.5903 19.5903 19.2843 19.782 18.908C20 18.4802 20 17.9201 20 16.8V13M11 4H7.2C6.07989 4 5.51984 4 5.09202 4.21799C4.7157 4.40973 4.40973 4.71569 4.21799 5.09202C4 5.51984 4 6.0799 4 7.2V16.8C4 17.4466 4 17.9066 4.04193 18.2622M18 9V6M18 6V3M18 6H21M18 6H15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                                                            </svg>
                                                                                        </button>
                                                                                    </div>
                                                                                    {/*    )} */}

                                                                                    {/* Show Upload Button When No Image is Uploaded */}
                                                                                    {/* {!planItem.image && (
    <button className="relative bg-purple-500 text-white p-2 rounded-full shadow-md">
      <input
        type="file"
        accept="image/*"
        className="absolute inset-0 opacity-0 cursor-pointer"
        onChange={(e) => handleImageChange(e, dayIdx, planIdx)}
      />

  
      <svg viewBox="0 0 24 24" height={24} width={24} fill="white" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.2647 15.9377L12.5473 14.2346C11.758 13.4519 11.3633 13.0605 10.9089 12.9137C10.5092 12.7845 10.079 12.7845 9.67922 12.9137C9.22485 13.0605 8.83017 13.4519 8.04082 14.2346L4.04193 18.2622M14.2647 15.9377L14.606 15.5991C15.412 14.7999 15.8149 14.4003 16.2773 14.2545C16.6839 14.1262 17.1208 14.1312 17.5244 14.2688C17.9832 14.4253 18.3769 14.834 19.1642 15.6515L20 16.5001M14.2647 15.9377L18.22 19.9628M18.22 19.9628C17.8703 20 17.4213 20 16.8 20H7.2C6.07989 20 5.51984 20 5.09202 19.782C4.7157 19.5903 4.40973 19.2843 4.21799 18.908C4.12583 18.7271 4.07264 18.5226 4.04193 18.2622M18.22 19.9628C18.5007 19.9329 18.7175 19.8791 18.908 19.782C19.2843 19.5903 19.5903 19.2843 19.782 18.908C20 18.4802 20 17.9201 20 16.8V13M11 4H7.2C6.07989 4 5.51984 4 5.09202 4.21799C4.7157 4.40973 4.40973 4.71569 4.21799 5.09202C4 5.51984 4 6.0799 4 7.2V16.8C4 17.4466 4 17.9066 4.04193 18.2622M18 9V6M18 6V3M18 6H21M18 6H15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  )} */}
                                                                                </div>
                                                                            </div>


                                                                        </div>
                                                                    )}
                                                                </div>

                                                            </>
                                                        ))}
                                                        <button
                                                            onClick={(event) => handleAddPlan(event, dayIdx)}
                                                            className="mt-4 p-2 bg-black text-white rounded-md font-bold"
                                                        >
                                                            + Add Plan
                                                        </button>
                                                    </div>

                                                </>
                                            )}
                                        </div>
                                    ))}

                                    {/* Add New Day Button */}
                                    <button
                                        onClick={handleAddDay}
                                        className="mt-4 p-2 bg-black text-white rounded-md font-bold"
                                    >
                                        + Add Day
                                    </button>
                                </div>
                            </div>
                        </div>

                    </DialogBody>
                    <DialogFooter>
                        <Button variant="text" onClick={() => setOpen(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="gradient">
                            Save
                        </Button>
                    </DialogFooter>
                </form>
            </Dialog>

        </div>
    )
}

export default EditContent
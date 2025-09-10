import {
    Card,
    CardHeader,
    CardBody,
    Typography,
    Dialog,
    DialogHeader,
    DialogBody,
    DialogFooter,
    Button,
    Input,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { fetchHandler } from "@/utils/Api";
import { GET_ALL_CATEGORIES, GET_CONTENTS, REMOVE_COUNSELLING_CONTENTS } from "@/utils/Endpoint";
import toast from "react-hot-toast";
import { useLoader } from "@/context/LoaderContext";
import { formatTimestamp } from "@/utils/Functions";
import AddContent from "@/components/AddContent";
import EditContent from "@/components/editContent";
import { PencilIcon } from "@heroicons/react/24/solid";
import { TrashIcon } from "@heroicons/react/24/outline";

export function Content() {
    const { setLoader } = useLoader();
    const [profiles, setProfiles] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [open, setOpen] = useState(false);
    const [openAdd, setOpenAdd] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);

    const [selectedProfile, setSelectedProfile] = useState(null);
    const [selectedProfileStatus, setSelectedProfileStatus] = useState(null);
    //     content: [{ title: "", plan: [] }],
    //     status: "active", // Default status
    // });
    const [selectedContent, setselectedContent] = useState(null);
    const [categories, setCategories] = useState([])

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const [profilesPerPage, setProfilesPerPage] = useState(10); // Default 10 items per page

    // Fetch profiles data 
    const getData = async () => {
        try {
            const response = await fetchHandler(GET_CONTENTS, "", false, setLoader, "GET");
            setProfiles(response?.data?.counsellingData || []);
        } catch (error) {
            console.error("Error fetching counsellingData:", error);
        }

    };

    const getCategories = async () => {

        try {
            const response = await fetchHandler(GET_ALL_CATEGORIES, "", false, setLoader, "GET");
    

            setCategories(response?.data?.data || []);
        } catch (error) {
            console.error("Error fetching users:", error);
        }
    }

    useEffect(() => {
        getData();
        getCategories();
    }, [open]);

    const filteredProfiles = profiles.filter((profile) =>
        `${profile?.category} ${profile?.status} ${profile?._id}`.toLowerCase().includes(searchQuery.toLowerCase().trim())
    );

    // Adjust current page if the filtered list is smaller
    useEffect(() => {
        if (currentPage > Math.ceil(filteredProfiles.length / profilesPerPage)) {
            setCurrentPage(1);
        }
    }, [filteredProfiles.length, currentPage, profilesPerPage]);

    // Paginate filtered profiles
    const indexOfLastProfile = currentPage * profilesPerPage;
    const indexOfFirstProfile = indexOfLastProfile - profilesPerPage;
    const currentProfiles = filteredProfiles.slice(indexOfFirstProfile, indexOfLastProfile);

    // Handle page change
    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    // Handle change in "Content per Page"
    const handleContentPerPageChange = (e) => {
        setProfilesPerPage(Number(e.target.value));
        setCurrentPage(1); // Reset to first page
    };

    const handleEdit = (profile) => {
   

        setSelectedProfile(profile);
      
        // setSelectedProfileStatus(profile.status)
        setOpen(true);
    };



    const handleDelete = async () => {
        try {
            const url = `${REMOVE_COUNSELLING_CONTENTS}/${selectedProfile._id}`
            const response = await fetchHandler(
                url,
                // { profile_id: selectedProfile._id },
                "",
                true,
                setLoader,
                "DELETE"
            );
            toast.success(response.data.message);
            getData()
            // setProfiles((prev) => prev.filter((profile) => profile._id !== selectedProfile._id));
        } catch (error) {
            console.error("Error deleting profile:", error);
            toast.error("Failed to delete profile. Please try again.");
        } finally {
            setOpenDelete(false);
        }
    };

    const confirmDelete = (_id) => {
        setSelectedProfile({ _id: _id });
        setOpenDelete(true);
    };
    
   
    
    // const handleAddProfile = async () => {
    //     try {
    //         setLoader(true); // Show loader while API call is in progress
    //         const response = await fetchHandler(ADD_CATEGORIES, newProfile, true, setLoader, "POST");

    //         toast.success(response?.data?.message);
    //         if (response?.data?.status) {
    //             setNewProfile({ category: "", content: [{ title: "", plan: [] }], status: "active" });
    //             getData(); // Refresh data
    //         }
    //     } catch (error) {
    //         console.error("Error adding profile:", error);
    //         toast.error("Failed to add profile. Please try again.");
    //     } finally {
    //         setOpen(false); // Close the dialog
    //         setLoader(false); // Hide loader after API call is complete
    //     }
    // };

    // const handleAddProfileInput = (e) => {
    //     const { name, value } = e.target;
    //     setNewProfile((prev) => ({ ...prev, [name]: value }));
    // };

    const [selectedDay, setSelectedDay] = useState(null);

    const [selectedPlan, setSelectedPlan] = useState(null);

    const handleDayClick = (idx) => {
        setSelectedDay(selectedDay === idx ? null : idx); // Toggle day selection
        setSelectedPlan(null); // Reset plan selection when changing day
    };

    const handlePlanClick = (idx) => {
        setSelectedPlan(selectedPlan === idx ? null : idx); // Toggle plan selection
    };

    const handleContentChange = (e, dayIdx, planIdx, fiel) => {
        // Handle change for plan fields (e.g., title, content)
        const updatedContent = [...selectedProfile.content];
        updatedContent[dayIdx].plan[planIdx][field] = e.target.value;
        // Assuming you have a way to update the content in the state (or backend)
        // Update the state with the modified content
        // For example:
        // setSelectedProfile({ ...selectedProfile, content: updatedContent });
    };


 




    return (
        <div className="mt-12 mb-8 flex flex-col gap-12">
            <Card>
                <CardHeader variant="gradient" color="gray" className="mb-8 p-6">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <Typography variant="h6" color="white">
                            Profile Questions Table
                        </Typography>
                        <div className="flex items-center gap-2">
                            <Typography variant="body2" color="white">
                                Search:
                            </Typography>
                            <Input
                                type="text"
                                placeholder="Search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="text-white"
                                style={{ backgroundColor: "#1f2937" }}
                            />
                            {/* Add Profile Button */}
                            <Button size="sm" color="green" className="ml-4" onClick={() => setOpenAdd(true)}>
                                
                                + Add Content
                            </Button>
                        </div>
                    </div>
                </CardHeader>

                <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">
                    <table className="w-full min-w-[640px] table-auto">
                        <thead>
                            <tr>
                                {["Content Title", "Status", "Days", "Created At", "Actions"].map((el) => (
                                    <th key={el} className="border-b border-blue-gray-50 py-3 px-5 text-left">
                                        <Typography
                                            variant="small"
                                            className="text-[11px] font-bold uppercase text-blue-gray-400"
                                        >
                                            {el}
                                        </Typography>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {currentProfiles.length > 0 ? (
                                currentProfiles.map(({ _id, category, content, status, review, createdAt, name }, index) => (
                                    <tr key={_id}>
                                        {/* <td className="py-3 px-5">{index + 1}</td> */}
                                        {/* <td className="py-3 px-5">{category}</td> */}
                                        <td className="py-3 px-5">{name}</td>
                                        {/* <td className="py-3 px-5">{content[index]?.title}</td> */}
                                        <td className="py-3 px-5">{status == "active" ? "Active" : "Inactive"}</td>
                                        <td className="py-3 px-5">{content?.length}</td>
                                        <td className="py-3 px-5">{formatTimestamp(createdAt)}</td>
                                        <td className="py-3 px-5 flex gap-2">
                                            <Button size="sm" onClick={() => handleEdit({ _id, category, content, status, review, createdAt, name })}>
                                                {/* Edit */}
                                                <PencilIcon className="w-5 h-5" />
                                            </Button>
                                            <Button size="sm" variant="outlined" color="red" onClick={() => confirmDelete(_id)}>
                                                {/* Delete */}
                                                <TrashIcon className="w-5 h-5" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="py-3 px-5 text-center">
                                        No profiles found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </CardBody>

                {/* Showing X–Y of Z */}

                {/* Pagination Controls */}
                <div className="flex justify-between items-center px-6 py-4">

                    <div className="flex items-center gap-2">
                        <Typography variant="body2" color="gray">
                            Content per page:
                        </Typography>
                        <select
                            value={profilesPerPage}
                            onChange={handleContentPerPageChange}
                            className="border border-gray-300 rounded p-2"
                        >
                            {[10, 20, 30].map((option) => (
                                <option key={option} value={option}>{option}</option>
                            ))}

                        </select>
                    </div>
                    <div className="px-6 py-4">
                        <Typography variant="body2" color="gray">
                            {`Showing ${indexOfFirstProfile + 1}–${Math.min(indexOfLastProfile, filteredProfiles.length)} of ${filteredProfiles.length}`}
                        </Typography>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            // size="sm"
                            // color="blue"
                            onClick={() => paginate(currentPage > 1 ? currentPage - 1 : 1)}
                            disabled={currentPage === 1}
                        >
                            Prev
                        </Button>
                        <Button
                            // size="sm"
                            // color="blue"
                            onClick={() => paginate(currentPage < Math.ceil(filteredProfiles.length / profilesPerPage) ? currentPage + 1 : currentPage)}
                            disabled={currentPage === Math.ceil(filteredProfiles.length / profilesPerPage)}
                        >
                            Next
                        </Button>
                    </div>
                </div>
            </Card>

            {/* Add Profile Dialog */}
       <AddContent openAdd={openAdd} setOpenAdd={setOpenAdd} selectedProfile={selectedProfile} setSelectedProfile={setSelectedProfile} />
            {/* <Dialog open={openAdd} handler={() => setOpenAdd(false)}>
                <DialogHeader>Add New Content</DialogHeader>
                <DialogBody>


              
                    <div className="relative">
                        <label className="text-sm font-semibold">Select Category</label>
                        <select
                            id="category"
                            name="category"
                            value={newProfile?.category || ""}
                            onChange={(e) => setNewProfile({ ...newProfile, category: e.target.value })}
                            className="w-full p-2 border border-gray-300 rounded bg-white"
                            required
                        >
                            <option value="">Select Category</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}  
                        </select>
                    </div>



       
                        <div className="relative">
                                <label htmlFor="status" className="text-sm font-semibold">Status</label>
                                <select
                                    name="status"
                                    value={newProfile?.status}
                                    onChange={(e) => setNewProfile({ ...newProfile, status: e.target.value })}
                                    // value={selectedProfileStatus}
                                    // onChange={(e)=>{selectedProfileStatus(e.target.value)}}
                                    className="w-full p-2 border border-gray-300 rounded bg-white"
                                    required
                                >
                                    <option value="" disabled>Select Status</option>
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                            </div>

                </DialogBody>
                <DialogFooter>
                    <Button color="red" onClick={() => setOpenAdd(false)}>Cancel</Button>
                    <Button color="green">Add</Button>
                </DialogFooter>
            </Dialog> */}


            {/* Popup for editing user */}

    <EditContent open={open} setOpen={setOpen} selectedProfile={selectedProfile} setSelectedProfile={setSelectedProfile}/>

     {/* Delete Confirmation Popup */}
     <Dialog open={openDelete} handler={setOpenDelete}>
        <DialogHeader>Confirm Deletion</DialogHeader>
        <DialogBody>
          Are you sure you want to delete this user? This action cannot be undone.
        </DialogBody>
        <DialogFooter>
          <Button variant="text" onClick={() => setOpenDelete(false)}>
            Cancel
          </Button>
          <Button color="red" onClick={handleDelete}>
            Delete
          </Button>
        </DialogFooter>
      </Dialog>
        </div>
    );
}

export default Content;

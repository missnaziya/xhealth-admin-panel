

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
  Avatar,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { fetchHandler } from "@/utils/Api";
import { GET_ALL_USERS, UPDATE_USER, DELETE_USER, GET_ALL_CATEGORIES, UPDATE_CATEGORIES, REMOVE_CATEGORIES, ADD_CATEGORIES, GET_REVIEW_OPTION, UPDATE_REVIEW_OPTION } from "@/utils/Endpoint";
import toast from "react-hot-toast";
import { useLoader } from "@/context/LoaderContext";
import { formatTimestamp } from "@/utils/Functions";
import { CameraIcon, PencilIcon } from "@heroicons/react/24/solid";
import imageCompression from "browser-image-compression";
import { TrashIcon } from "@heroicons/react/24/outline";

export function ReviewOptions() {
  const { setLoader } = useLoader();
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [openAdd, setOpenAdd] = useState(false); 
   const [newCategory, setNewCategory] = useState({
    name: "",
    status: "active", // Default status
    level: null
  });
  const [filter, setFilter] = useState("all")

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(10); // Default 10 items per page
  

  // Fetch users data
  const getData = async () => {
    try {
      const response = await fetchHandler(GET_REVIEW_OPTION, "", false, setLoader, "GET");
      // const sortedData = response?.data?.data?.sort((a, b) => a.level - b.level) || [];
      setUsers(response.data.options.reverse());
      // setUsers(response?.data?.data || []);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };
  useEffect(() => {
    getData();
  }, []);




  const filteredUsers = users.filter((user) =>
    `${user?.name} ${user?.email} ${user?.phone}  ${user?.status} ${user?.level}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase().trim())
  );
  
  // Adjust current page if the filtered list is smaller
  useEffect(() => {
    if (currentPage > Math.ceil(filteredUsers.length / usersPerPage)) {
      setCurrentPage(1);
    }
  }, [filteredUsers.length, currentPage, usersPerPage]);
  
  // Paginate filtered users
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  
  
  // Handle page change
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleEdit = (user) => {
    setSelectedUser(user);
    setOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let { name, status , level, image, value } = selectedUser;
      // if(status == "inactive"){
      //   level = 0;
      // }
      const response = await fetchHandler(
        UPDATE_REVIEW_OPTION,
        { id: selectedUser._id, name, image, value },
        true,
        setLoader,
        "PUT"
      );
      toast.success(response.data.message);
      setUsers((prev) =>
        prev.map((user) => (user._id === selectedUser._id ? selectedUser : user))
      );
      getData();
    } catch (error) {
      console.error("Error updating user:", error);
      toast.error(error?.response?.data?.message);
    } finally {
      setOpen(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSelectedUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleDelete = async () => {
    try {
  
      
      const response = await fetchHandler(
        REMOVE_CATEGORIES,
        { category_id: selectedUser._id },
        true,
        setLoader,
        "DELETE"
      );
      toast.success(response.data.message);
      setUsers((prev) => prev.filter((user) => user._id !== selectedUser._id));
    } catch (error) {
      console.error("Error deleting user:", error?.response?.data?.message);
      toast.error(error?.response?.data?.message);
    } finally {
      setOpenDelete(false);
    }
  };

  const confirmDelete = (userId) => {
    setSelectedUser({ _id: userId });
    setOpenDelete(true);
  };

  const handleAddCategoryInput = (e) => {
    const { name, value } = e.target;
    setNewCategory((prev) => ({ ...prev, [name]: value }));
  };
  
  // useEffect(()=>{
  
  // },[filter])

  const placeholderImage = "/img/user.jpg";

  const handleImageChange = async (e) => {
      const file = e.target.files[0]; // Get the selected file
      if (file) {
        try {
          // Define compression options
          const options = {
            maxSizeMB: 1, // Maximum size in MB (adjust as needed)
            maxWidthOrHeight: 800, // Maximum width or height
            useWebWorker: true, // Use web worker for faster compression
          };
  
          // Compress the image
          const compressedFile = await imageCompression(file, options);
          const reader = new FileReader();
  
          reader.onloadend = () => {
            const compressedBase64 = reader.result; // Get compressed image in base64
            // setImagePreview(compressedBase64); // Preview image
            // setImageBase64(compressedBase64); // Set base64 image data
  
            setSelectedUser((prev) => ({ ...prev, image: compressedBase64 }));
  
            // setEditForm((prev) => ({ ...prev, id: adminData._id, profile_image: compressedBase64,    })); // Add compressed image to form
  
            // handleEditSave({  id: adminData._id, profile_image: compressedBase64,    }); // Save the changes to the user
          };
  
          reader.readAsDataURL(compressedFile); // Convert the compressed file to base64
        } catch (error) {
          console.error("Error compressing image:", error);
        }
      }
    };

  return (
    <div className="mt-12 mb-8 flex flex-col gap-12">
      <Card>
      <CardHeader variant="gradient" color="gray" className="mb-8 p-6">
  <div className="flex flex-col sm:flex-row justify-between items-center">
    <Typography variant="h6" color="white">
      Review Options Table
    </Typography>
    <div className="flex flex-col sm:flex-row items-center gap-2">
      <Typography variant="body2" color="white">
        {/* Search: */}
      </Typography>
      <Input
        type="text"
        placeholder="Search"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="text-white"
        style={{ backgroundColor: "#1f2937" }}
      />
        {/* Filter Dropdown */}
        {/* <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="ml-4 p-2 bg-gray-700 text-white rounded"
      >
        <option value="all">View All</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
      <Button
        size="sm"
        color="green"
        className="ml-4"
        onClick={() => setOpenAdd(true)} 
      >
       + Add Category
      </Button> */}
    </div>
  </div>
</CardHeader>

        <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">
          <table className="w-full min-w-[640px] table-auto">
            <thead>
              <tr>
                {["Rank", "Name", "image",  "Actions"].map((el) => (
                  <th
                    key={el}
                    className="border-b border-blue-gray-50 py-3 px-5 text-left"
                  >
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
              {currentUsers?.length > 0 ? (
                currentUsers?.filter(user => filter === "all" || user.status === filter)?.map(({level, _id, name, status, phone, createdAt , value , image }) => (
                  <tr key={_id}>
                   <td className="py-3 px-5">{value}</td> 
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-4">
                        <div>
                          <Typography className="font-semibold">{name}</Typography>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 ">
                            <img
                              src={image || placeholderImage}
                              alt="Profile Image "
                              style={{
                                width: "40px",
                                height: "40px",
                                borderRadius: "50%",
                                objectFit: "cover",
                                display: "block", // Ensures it behaves as a block element
                                // margin: "auto", // Centers the image
                              }}
                            />
                          </td>
                    {/* <td className="py-3 px-5">{formatTimestamp(createdAt)}</td> */}
                    <td className="py-3 px-5 flex gap-2">
                      <Button
                        size="sm"
                        onClick={() =>
                          handleEdit({ _id, name, phone, level, status, createdAt, image, value })
                        }
                      >
                          <PencilIcon className="w-5 h-5" />
                        {/* Edit */}
                      </Button>
                      {/* <Button size="sm" variant="outlined" color="red" onClick={() => confirmDelete(_id)}>
                        <TrashIcon className="w-5 h-5" />
                      </Button> */}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="py-3 px-5 text-center">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </CardBody>
      </Card>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-4">
  {/* Users per page dropdown */}
  <div className="flex items-center">
    <Typography variant="body2" color="gray">
      Users per page:
    </Typography>
    <select
      value={usersPerPage}
      onChange={(e) => setUsersPerPage(Number(e.target.value))}
      className="ml-2 p-2 border border-gray-300 rounded bg-gray-800 text-white"
    >
      {[10,  20, 30].map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  </div>

  {/* Pagination information and buttons */}
  <div className="flex flex-col sm:flex-row items-center gap-4">
    {/* Display the dynamic "show X of Y" */}
    <Typography variant="body2" color="gray">
      {`Showing ${indexOfFirstUser + 1}–${Math.min(indexOfLastUser, filteredUsers.length)} of ${filteredUsers.length}`}
    </Typography>

    {/* Pagination navigation buttons */}
    <div className="flex items-center gap-2">
      <Button
        disabled={currentPage === 1}
        onClick={() => paginate(currentPage - 1)}
      >
        Prev
      </Button>
      <Typography variant="body2" color="gray">{`Page ${currentPage}`}</Typography>
      <Button
        disabled={currentPage === Math.ceil(filteredUsers.length / usersPerPage)}
        onClick={() => paginate(currentPage + 1)}

      >
        Next
      </Button>
    </div>
  </div>
</div>



      {/* Popup for editing user */}
      <Dialog open={open} handler={setOpen}>
        <DialogHeader>Edit Category</DialogHeader>
        <form onSubmit={handleSubmit}>
          <DialogBody>
<Typography>Image</Typography>

            <div className="flex flex-col gap-4">
              {/* <div className="relative">
                           <Avatar
                             src={selectedUser?.name|| placeholderImage}
                             // src={imagePreview || adminData?.profile_image || placeholderImage}
                             alt={selectedUser?.name || "Admin"}
                             size="xl"
                             variant="rounded"
                             className="rounded-lg shadow-lg shadow-blue-gray-500/40"
                           />
                           <button className="absolute bottom-1 right-1 bg-purple-500 text-white p-1 rounded-full shadow-md">
                           <input
                             type="file"
                             accept="image/*"
                             className="absolute inset-0 opacity-0 cursor-pointer"
                            //  onChange={handleImageChange}
                           />
                             <CameraIcon className="h-5 w-5" />
                           </button>
                         </div> */}
<div className="mb-2 flex items-center justify-between flex-wrap ">
{/* {selectedUser?.image} */}
<div className="relative">
  <Avatar
    // src={placeholderImage}
    src={selectedUser?.image|| placeholderImage}
    // src={imagePreview || adminData?.profile_image || placeholderImage}
    alt={"Admin"}
    size="xl"
    // variant="rounded"
    className="rounded-lg shadow-lg shadow-blue-gray-500/40"
  />
  <button className="absolute bottom-1 right-1 bg-black text-white p-1 rounded-full shadow-md">
    <input
      type="file"
      accept="image/*"
      className="absolute inset-0 opacity-0 cursor-pointer"
      onChange={handleImageChange}
    />
    <CameraIcon className="h-5 w-5" />
  </button>
</div>
</div>

                 {/* Dropdown for status */}
              <Input
                label="Name"
                name="name"
                value={selectedUser?.name || ""}
                onChange={handleChange}
                required
            
              />
    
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

export default ReviewOptions;

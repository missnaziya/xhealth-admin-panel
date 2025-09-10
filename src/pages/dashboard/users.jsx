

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
import { GET_ALL_USERS, UPDATE_USER, DELETE_USER, GET_ALL_USERS_PROFILE, GET_USER_COUNSELLING_CONTENT } from "@/utils/Endpoint";
import toast from "react-hot-toast";
import { useLoader } from "@/context/LoaderContext";
import { exportToCSV, exportToPDF, exportUserToPDF, formatTimestamp } from "@/utils/Functions";
// import jsPDF from "jspdf";
// import "jspdf-autotable";
import jsPDF from "jspdf";
import "jspdf-autotable"; // Import the plugin
import { ArrowDownIcon, ArrowDownTrayIcon, ArrowLeftIcon, ArrowUpIcon, CameraIcon, PencilIcon } from "@heroicons/react/24/solid";
import { TrashIcon } from "@heroicons/react/24/outline";
import SelectedUserProfile from "@/components/SelectedUserProfile";
import imageCompression from "browser-image-compression";
import CounsellingContent from "@/components/CounsellingContent";

export function Tables() {
  const { setLoader } = useLoader();
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [checkedUsers, setCheckedUsers] = useState([]);
  const [selectedUserProfile, setSelectedUserProfile] = useState(null);
  const [selectedUserCounsellingData, setSelectedUserCounsellingData] = useState(null);
  const [searchParam, setSearchParam] = useState(null);
  const [sortOrder, setSortOrder] = useState(null); // 'asc' | 'desc' | null
  const [sortBy, setSortBy] = useState(null); // 'asc' | 'desc' | null


  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(10); // Default number of users per page

  // Fetch users data
  const getData = async () => {
    try {
      const response = await fetchHandler(GET_ALL_USERS, "", false, setLoader, "GET");

      const reverseData = response?.data?.users ? [...response.data.users] : [];
      // const reverseData = response?.data?.users ? [...response.data.users].reverse() : [];
      setUsers(reverseData);

    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {

    }
  };
  // Fetch users data
  const getProfileData = async (user) => {
    try {
      // const response = await axios.get(GET_ALL_USERS_PROFILE);
      const response = await fetchHandler(`${GET_ALL_USERS_PROFILE}/${user?._id}`, "", false, setLoader, "GET");

      setSelectedUserProfile(response?.data?.profile);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
    }
  };
  // Fetch users data
  const getCounsellingData = async (user) => {
    try {
      // const response = await axios.get(GET_ALL_USERS_PROFILE);
      const response = await fetchHandler(`${GET_USER_COUNSELLING_CONTENT}/${user?._id}`, "", false, setLoader, "GET");
console.log("response", response);

setSelectedUserCounsellingData(response?.data?.counsellingContent);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
    }
  };
  useEffect(() => {
    getData();
  }, []);


  // let filteredUsers = users.filter((user) =>
  //   `${user.name} ${user.email} ${user.phone} ${user._id} ${formatTimestamp(user.createdAt)}`
  //     .toLowerCase()
  //     .includes(searchQuery.toLowerCase().trim())
  // );
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const filteredUsers = users
    .filter((user) =>
      `${user.name} ${user.email} ${user.phone} ${user._id} ${formatTimestamp(user.createdAt)}`
        .toLowerCase()
        .includes(searchQuery.toLowerCase().trim())
    )
    .filter((user) => {
      const userDate = new Date(user.createdAt);
      const start = startDate ? new Date(startDate) : null;
      const end = endDate ? new Date(endDate) : null;
      return (!start || userDate >= start) && (!end || userDate <= end);
    });

  // Adjust current page if the filtered list is smaller
  useEffect(() => {
    if (currentPage > Math.ceil(filteredUsers.length / usersPerPage)) {
      setCurrentPage(1);
    }
  }, [filteredUsers.length, currentPage, usersPerPage]);

  // Paginate filtered users
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  let currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);


  // Handle page change
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleEdit = (user) => {
    setSelectedUser(user);
    getProfileData(user)
    getCounsellingData(user)
    setOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { name, email, phone, gender, preferred_language, profile_image } = selectedUser;
      const response = await fetchHandler(
        UPDATE_USER,
        { id: selectedUser._id, name, email, phone, profile_image },
        true,
        setLoader,
        "PUT"
      );
      toast.success(response.data.message);
      setOpen(false);
      setUsers((prev) =>
        prev.map((user) => (user._id === selectedUser._id ? selectedUser : user))
      );
    } catch (error) {
      console.error("Error updating user:", error);
      toast.error("Failed to update user. Please try again.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSelectedUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleDelete = async () => {
    try {
      const response = await fetchHandler(
        DELETE_USER,
        { user_id: selectedUser._id },
        true,
        setLoader,
        "DELETE"
      );
      toast.success(response.data.message);
      setUsers((prev) => prev.filter((user) => user._id !== selectedUser._id));
      setOpenDelete(false);
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error("Failed to delete user. Please try again.");
    }
  };

  const confirmDelete = (userId) => {
    setSelectedUser({ _id: userId });
    setOpenDelete(true);
  };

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

          setSelectedUser((prev) => ({ ...prev, profile_image: compressedBase64 }));

          // setEditForm((prev) => ({ ...prev, id: adminData._id, profile_image: compressedBase64,    })); // Add compressed image to form

          // handleEditSave({  id: adminData._id, profile_image: compressedBase64,    }); // Save the changes to the user
        };

        reader.readAsDataURL(compressedFile); // Convert the compressed file to base64
      } catch (error) {
        console.error("Error compressing image:", error);
      }
    }
  };


  const handleCheckboxChange = (userId) => {
    setCheckedUsers((prevChecked) =>
      prevChecked.includes(userId)
        ? prevChecked.filter((id) => id !== userId)
        : [...prevChecked, userId]
    );
  };




  const handleSort = (order, field) => {
    setSortOrder(order);
    setSortBy(field)
    console.log(`Sorting Started column in ${order} order ${field}`);
    // Implement sorting logic here
  };

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const url = `${GET_ALL_USERS}?sortBy=${sortBy}&order=${sortOrder}`;
        const response = await fetchHandler(url, "", false, setLoader, "GET");
        console.log("resssss", response);

        setUsers(response?.data?.users);
        // setUsers()
        // currentUsers = response?.data?.users;
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    if (sortOrder) {
      fetchUsers();
    }
  }, [sortOrder, sortBy]);

  const [lastCall, setLastCall] = useState(0); // Persist across function calls
  const throttleDelay = 500; // 9 seconds

  const fetchSearchedUsers = async (searchParam) => {
    const now = Date.now();

    console.log("Now:", now, "LastCall:", lastCall, "Diff:", now - lastCall);

    if (now - lastCall < throttleDelay) {
      console.log("⏳ Throttled: Request skipped");
      return; // Ignore calls within the delay time
    }

    // ✅ Update lastCall here to prevent multiple API calls
    setLastCall(now);

    try {
      const url = `${GET_ALL_USERS}?search=${searchParam}`;
      const response = await fetchHandler(url, "", false, setLoader, "GET");
      console.log("✅ Response received:", response);

      setUsers(response?.data?.users);
    } catch (error) {
      console.error("❌ Error fetching users:", error);
    }
  };

  return (
    <div className="mt-12 mb-8 flex flex-col  gap-12">
      {!open ? <>

        <Card>
          <CardHeader variant="gradient" color="gray" className="mb-8 p-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              {/* <Typography variant="h6" color="white">
              Users Table
            </Typography> */}
              <div className="flex flex-col sm:flex-row items-center  gap-1">
                <Typography variant="body2" color="white">From: <Input
                  type="date"
                  value={startDate}
                  onChange={(e) => {
                    const newStartDate = e.target.value;
                    if (endDate && new Date(newStartDate) > new Date(endDate)) {
                      toast.error("'From' date cannot be greater than 'To' date.");
                    } else {
                      setStartDate(newStartDate);
                    }
                  }}
                  className="text-white sm:w-full"
                  style={{ backgroundColor: "gray" }}
                /></Typography>



                <Typography variant="body2" color="white">To:  <Input
                  type="date"
                  value={endDate}
                  onChange={(e) => {
                    const newEndDate = e.target.value;
                    if (startDate && new Date(newEndDate) < new Date(startDate)) {
                      toast.error("'To' date cannot be less than 'From' date.");
                    } else {
                      setEndDate(newEndDate);
                    }
                  }}
                  className="text-white"
                  style={{ backgroundColor: "gray" }}
                />
                </Typography>
                {/* Clear Filter Button */}
                <Typography variant="body2" color="white">

                  <Button
                    onClick={() => {
                      setStartDate("");
                      setEndDate("");
                    }}
                    className="w-full mt-6 bg-red-500 text-white rounded-lg overflow-visible "
                    style={{ overflow: "visible !important" }}
                  >
                    Clear
                  </Button>

                </Typography>

              </div>

              <div className="flex flex-col sm:flex-row  items-center gap-2">
                <Typography variant="body2" color="white">
                  {/* Search: */}
                </Typography>
                <Input
                  type="text"
                  placeholder="Search"
                  value={searchParam}
                  onChange={(e) => { fetchSearchedUsers(e.target.value) }}
                  // onChange={(e) => { setSearchParam(e.target.value) }}
                  // value={searchQuery}
                  // onChange={(e) => { setSearchQuery(e.target.value) }}
                  className="text-white"
                  style={{ backgroundColor: "#1f2937" }}
                />
                <div className="flex flex-row  gap-2">


                  <Button onClick={() => {
                    const dataToExport = checkedUsers.length > 0
                      ? currentUsers.filter(user => checkedUsers.includes(user._id))
                      : users;

                    exportToPDF(dataToExport);
                  }} color="" className="bg-gray-600">
                    <div className="flex flex-row items-center gap-2">
                      <ArrowDownTrayIcon className="w-5 h-5" />
                      PDF
                    </div>
                  </Button>
                  <Button
                    onClick={() => {
                      const dataToExport = checkedUsers.length > 0
                        ? currentUsers.filter(user => checkedUsers.includes(user._id))
                        : users;

                      exportToCSV(dataToExport);
                    }}
                    color="" className="bg-gray-600">

                    <div className="flex flex-row items-center gap-2">
                      <ArrowDownTrayIcon className="w-5 h-5" />
                      CSV
                    </div>
                  </Button>
                </div>


              </div>



            </div>
          </CardHeader>
          <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">
            <table className="w-full min-w-[640px] table-auto">
              <thead>
                <tr>
                  {["Select", "Profile", "User", "Email", "Phone", "Created", "Actions"].map((el) => (
                    <th key={el} className="border-b border-blue-gray-50 py-3 px-5 text-left">
                      <Typography variant="small" className="text-[11px] font-bold uppercase text-blue-gray-400 flex items-center gap-1">
                        {el}
                        {el === "User" && (
                          <span className="flex flex-row">
                            <ArrowUpIcon
                              className={`w-3 h-3 cursor-pointer ${sortOrder === "asc" && sortBy === "name" ? "text-black" : "text-gray-400"}`}
                              onClick={() => handleSort("asc", "name")}
                            />
                            <ArrowDownIcon
                              className={`w-3 h-3 cursor-pointer ${sortOrder === "desc" && sortBy === "name" ? "text-black" : "text-gray-400"}`}
                              onClick={() => handleSort("desc", "name")}
                            />
                          </span>
                        )}
                        {el === "Created" && (
                          <span className="flex flex-row">
                            <ArrowUpIcon
                              className={`w-3 h-3 cursor-pointer ${sortOrder === "asc" && sortBy === "createdAt" ? "text-black" : "text-gray-400"}`}
                              onClick={() => handleSort("asc", "createdAt")}
                            />
                            <ArrowDownIcon
                              className={`w-3 h-3 cursor-pointer ${sortOrder === "desc" && sortBy === "createdAt" ? "text-black" : "text-gray-400"}`}
                              onClick={() => handleSort("desc", "createdAt")}
                            />
                          </span>
                        )}
                        {el === "Email" && (
                          <span className="flex flex-row">
                            <ArrowUpIcon
                              className={`w-3 h-3 cursor-pointer ${sortOrder === "asc" && sortBy === "email" ? "text-black" : "text-gray-400"}`}
                              onClick={() => handleSort("asc", "email")}
                            />
                            {/* <ArrowDownIcon
              className={`w-3 h-3 cursor-pointer ${sortOrder === "desc" && sortBy === "email" ? "text-black" : "text-gray-400"}`}
              onClick={() => handleSort("desc","email")}
            /> */}

                          </span>
                        )}
                        {el === "Phone" && (
                          <span className="flex flex-row">
                            <ArrowUpIcon
                              className={`w-3 h-3 cursor-pointer ${sortOrder === "asc" && sortBy === "phone" ? "text-black" : "text-gray-400"}`}
                              onClick={() => handleSort("asc", "phone")}
                            />
                            {/* <ArrowDownIcon
              className={`w-3 h-3 cursor-pointer ${sortOrder === "desc" && sortBy === "phone" ? "text-black" : "text-gray-400"}`}
              onClick={() => handleSort("desc","phone")}
            /> */}

                          </span>
                        )}
                      </Typography>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {
                  currentUsers.length > 0 ? (

                    [...currentUsers]
                      .map(({ _id, name, email, phone, createdAt, profile_image, gender, preferred_language, country_code }) => (
                        <tr key={_id}>
                          <td className="py-3 px-3">
                            <input
                              type="checkbox"
                              checked={checkedUsers.includes(_id)}
                              onChange={() => handleCheckboxChange(_id)}
                              className="w-4 h-4 cursor-pointer bg-black accent-black"
                            />
                          </td>
                          <td className="py-3 px-3 ">
                            <img
                              src={profile_image || placeholderImage}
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

                          <td className="py-3 px-5">
                            <div className="flex items-center gap-4">
                              <div>
                                <Typography className="font-semibold">{name}</Typography>
                                {/* <Typography className="text-xs text-blue-gray-500">{email}</Typography> */}
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-5">{email}</td>
                          <td className="py-3 px-5">{phone}</td>
                          <td className="py-3 px-5">{formatTimestamp(createdAt)}</td>
                          <td className="py-3 px-5 flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleEdit({ _id, name, email, phone, createdAt, gender, preferred_language, country_code, profile_image })}
                            >
                              {/* View */}
                              <PencilIcon className="w-5 h-5" />
                            </Button>
                            {/* <Button
                        variant="outlined"
                        onClick={() => exportUserToPDF({ _id, name, email, phone, createdAt, gender, preferred_language, country_code ,...selectedUserProfile})}
                        className="flex items-center gap-2 bg-gray-600 text-white px-3 py-2 rounded-md hover:bg-dark transition"
                      >
                        <ArrowDownTrayIcon className="w-5 h-5" />

                      </Button> */}
                            <Button variant="outlined" size="sm" color="red" onClick={() => confirmDelete(_id)}>
                              {/* Delete */}
                              <TrashIcon className="w-5 h-5" />
                            </Button>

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
              {[10, 20, 30].map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* Pagination buttons */}
          {/* Pagination buttons */}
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
              <Typography variant="body2">{`Page ${currentPage}`}</Typography>
              <Button
                disabled={currentPage === Math.ceil(filteredUsers.length / usersPerPage)}
                onClick={() => paginate(currentPage + 1)}
              >
                Next
              </Button>
            </div>
          </div>

        </div>
      </> :
        <>
          <div className="flex justify-end gap-4 ">

            <Button type="button" variant="outlined" onClick={() => setOpen(false)}>
              <div className="flex  gap-4 ">

                <ArrowLeftIcon className="w-5 h-5" />
                Back
              </div>
            </Button>
            <Button type="button" onClick={() => { exportUserToPDF({ ...selectedUser, ...selectedUserProfile }) }} className="bg-gray-600">  <div className="flex flex-row items-center gap-2 " >
              <ArrowDownTrayIcon className="w-5 h-5" />
              PDF
            </div></Button>

          </div>
          <Card className="bg-gray-300">
            <div>

            </div>

            <div className="w-full sm:w-1/2 mx-auto p-6 bg-white shadow-lg rounded-lg border border-gray-300 m-10">
              {/* <img
                        src={ placeholderImage}
                        alt="Profile Image "
                        style={{
                          width: "100px",
                          height: "100px",
                          borderRadius: "50%",
                          objectFit: "cover",
                          display: "block", // Ensures it behaves as a block element
                          // margin: "auto", // Centers the image
                        }}
                      /> */}
              <div className="mb-2 flex items-center justify-between flex-wrap ">

                <div className="relative">
                  <Avatar
                    // src={placeholderImage}
                    src={selectedUser?.profile_image || placeholderImage}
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
              <h2 className="text-xl font-semibold mb-4">Edit User Info</h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <Input label="Name" name="name" value={selectedUser?.name || ""} onChange={handleChange} />
                {selectedUser?.email && <Input readOnly label="Email" name="email" value={selectedUser?.email || ""} onChange={handleChange} />}
                {selectedUser?.gender && <Input label="Gender" name="gender" value={selectedUser?.gender || ""} onChange={handleChange} />}
                <Input label="Language" name="language" value={selectedUser?.preferred_language || ""} onChange={handleChange} required />
                {selectedUser?.country_code && <Input label="Country Code" readOnly name="country_code" value={selectedUser?.country_code || ""} onChange={handleChange} />}
                {selectedUser?.phone && <Input label="Phone" readOnly name="phone" value={selectedUser?.phone || ""} onChange={handleChange} />}

                <div className="flex justify-end mt-4">
                  <Button type="submit" variant="gradient">Save</Button>
                </div>
              </form>
            </div>

            <SelectedUserProfile id={selectedUser._id} />
            <CounsellingContent id={selectedUser._id} />
          </Card>

        </>
      }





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

export default Tables;

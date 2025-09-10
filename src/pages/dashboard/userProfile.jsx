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
import { UPDATE_USER, DELETE_USER, GET_ALL_USERS_PROFILE, USER_PROFILES_UPDATE, USER_PROFILES_REMOVE } from "@/utils/Endpoint";
import toast from "react-hot-toast";
import { useLoader } from "@/context/LoaderContext";
import { formatTimestamp } from "@/utils/Functions";
import axios from "axios";
import { PencilIcon } from "@heroicons/react/24/solid";
import { EyeIcon, TrashIcon } from "@heroicons/react/24/outline";

export function UserProfile() {
  const { setLoader } = useLoader();
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5); // Default number of users per page

  // Fetch users data
  const getData = async () => {
    try {
      // const response = await axios.get(GET_ALL_USERS_PROFILE);
      const response = await fetchHandler(GET_ALL_USERS_PROFILE, "", false, setLoader, "GET");

      const reverseData = response?.data?.profiles ? [...response.data.profiles].reverse() : [];
      setUsers(reverseData);
      

    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {

    }
  };
  useEffect(() => {
    getData()
  }, []);


  const filteredUsers = users.filter((user) =>
    `${user?.nickname} ${user?.mood} ${user?.emotion} ${user?._id}  ${user?.feeling} ${user?.goal} ${user?.experience}  ${user?.trauma} ${user?.religion} ${user?.religious}  ${user?.userId?.name}  ${user?.userId?.email}`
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
      setOpen(false);
      setUsers((prev) =>
        prev.map((user) => (user._id === selectedUser._id ? selectedUser : user))
      );
    } catch (error) {
      console.error("Error updating user:", error);
      toast.error("Failed to update user. Please try again.");
    }
  };

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setSelectedUser((prev) => ({ ...prev, [name]: value }));
  // };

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


  const handleDelete = async () => {
    try {
      const response = await fetchHandler(
        REMOVE_CATEGORIES,
        { profile_id: selectedProfile._id },
        true,
        setLoader,
        "DELETE"
      );
      toast.success(response.data.message);
      setProfiles((prev) => prev.filter((profile) => profile._id !== selectedProfile._id));
    } catch (error) {
      console.error("Error deleting profile:", error);
      toast.error("Failed to delete profile. Please try again.");
    } finally {
      setOpenDelete(false);
    }
  };

  const confirmDelete = (profileId) => {
    setSelectedProfile({ _id: profileId });
    setOpenDelete(true);
  };

  const placeholderImage = "/img/user.jpg";

  return (
    <div className="mt-12 mb-8 flex flex-col gap-12">
      <Card>
        <CardHeader variant="gradient" color="gray" className="mb-8 p-6">
          <div className="flex flex-col sm:flex-row justify-between item-center">
            <Typography variant="h6" color="white">
              Users Profile Table
            </Typography>
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <Typography variant="body2" color="white">
                {/* Search: */}
              </Typography>
              <Input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value) }}
                className="text-white"
                style={{ backgroundColor: "#1f2937" }}
              />
            </div>
          </div>
        </CardHeader>
        <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">
          <table className="w-full min-w-[640px] table-auto">
            <thead>
              <tr>
                {["U-Name", "Answer 1", "Answer 2", "Answer 3", "Answer 4", "Actions"].map((el) => (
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
              {currentUsers.length > 0 ? (
                currentUsers.map((user, i) => (
                  // currentUsers.map(({ _id, question1,question2,question3, name, email, phone, createdAt, profile_image, gender, preferred_language, country_code, userId,nickname, mood ,emotion,feeling,goal,experience,trauma,religion,religious}) => (
                  <tr key={i}>

                    <td className="py-3 px-5">{user?.userId?.name}</td>
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-4">
                        <div>
                          <Typography className="font-semibold">{user?.question1?.answer}</Typography>
                          {/* <Typography className="text-xs text-blue-gray-500">{email}</Typography> */}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-5">{user?.question2?.answer}</td>
                    <td className="py-3 px-5">{user.question3?.answer}</td>
                    <td className="py-3 px-5">{user.question4?.answer}</td>
                    {/* <td className="py-3 px-5">{user?.experience}</td> */}
                    {/* <td className="py-3 px-5">{formatTimestamp(createdAt)}</td> */}
                    <td className="py-3 px-5 flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleEdit(user)}
                      >
                        {/* View */}
                        <EyeIcon className="w-5 h-5" />
                      </Button>
                      <Button size="sm" variant="outlined" color="red" onClick={() => confirmDelete(user._id)}>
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


      {/* Popup for editing user */}
      <Dialog open={open} handler={setOpen}>
        <DialogHeader>Edit User Profile</DialogHeader>
        <form onSubmit={handleSubmit}>
          <DialogBody>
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

export default UserProfile;

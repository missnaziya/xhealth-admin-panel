import React, { useEffect, useState } from "react";
import { Switch } from "@material-tailwind/react";
import { GET_CONTROLE_PANEL_DATA, UPDATE_lOGIN_METHOD } from "@/utils/Endpoint";
import { fetchHandler } from "@/utils/Api";
import { useLoader } from "@/context/LoaderContext";
import toast from "react-hot-toast";

const Setting = () => {
const [settings, setSettings] = useState({
    phone_login_enabled : false,
    email_login_enabled : false,
})
 
   const { setLoader } = useLoader();


const getData = async ()=>{
      try {
        const response = await fetchHandler(
            GET_CONTROLE_PANEL_DATA,
            "",
          true,
          setLoader,
          "GET"
          
        );
    
        
        
    if (response?.data) {

      
        setSettings({
          phone_login_enabled: response.data.control.emailLoginEnabled ,
          email_login_enabled: response.data.control.phoneLoginEnabled ,
        });
      }
      } catch (error) {
        toast.error("Failed to update. Please try again.");
        console.error("Error while updating features", error);
      } finally {
        // setIsEditOpen(false);
      }
}

   useEffect(()=>{
     getData();
   },[])

  // Generic Toggle Function
  const handleToggle = (key) => {
    setSettings((prevSettings) => ({
      ...prevSettings,
      [key]: !prevSettings[key], // Toggle based on the key
    }));
  };
  
  // Ensure at least one login method remains enabled
  //  const handleToggle = (key) => {
  //   const updatedSettings = { ...settings, [key]: !settings[key] };   
  //   // Check if both are false after toggle, then prevent change
  //   if (!updatedSettings.phone_login_enabled && !updatedSettings.email_login_enabled) {
  //     toast.error("At least one login method must be enabled.");
  //     return;
  //   }    
  //   setSettings(updatedSettings);
  // };

    const handleSave = async () => {
        try {
            const response = await fetchHandler(
                UPDATE_lOGIN_METHOD,
                settings,
              true,
              setLoader,
              "PATCH"
            );
            toast.success(response.data.message);
          } catch (error) {
            toast.error(error.response.data.message);
            console.error("Error fetching users:", error);
            getData()
          }
    
    };

  return (
    <div className="relative"> 
      {/* Background image (now behind the white card) */}
      {/* <div className="absolute inset-0 h-72 w-full overflow-hidden bg-[url('/img/background-image.png')] bg-cover bg-center z-0">
        <div className="absolute inset-0 h-full w-full bg-gray-900/75" />
      </div> */}
           <div className="relative mt-8 h-72 w-full overflow-hidden rounded-xl bg-[url('/img/background-image.png')] bg-cover	bg-center">
        <div className="absolute inset-0 h-full w-full bg-gray-900/75" />
      </div>

      {/* White card (z-index higher to appear in front) */}
      <div className="relative z-10 mx-3 p-4 -mt-16 mb-6 lg:mx-4 border border-blue-gray-100 rounded-lg bg-white shadow-md">
        <div className="p-4">
          <div className="mb-6 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">Control Panel</h2>
          </div>

          <div className="border p-4 flex justify-between items-center mb-4">
            <strong>
                
            <p className="text-gray-700">Enable Phone Login</p>
            </strong>
            <Switch
              color="dark"
              checked={settings.phone_login_enabled}
              onChange={() => handleToggle("phone_login_enabled")}
              ripple={true}
            />
          </div>


          <div className="border p-4 flex justify-between items-center mb-4">
            <strong>
                
            <p className="text-gray-700">Enable Email Login</p>
            </strong>
            <Switch
              color="dark"
              checked={settings.email_login_enabled}
              onChange={() => handleToggle("email_login_enabled")}
              ripple={true}
            />
          </div>

          <div className="mt-6 flex justify-center">
            <button className="px-4 py-2 bg-black text-white rounded-md shadow-md hover:bg-gray-700 transition" onClick={handleSave}>
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Setting;

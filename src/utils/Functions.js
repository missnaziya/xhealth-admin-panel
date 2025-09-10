const getEstimatedFare =  function (cat_id,Est_Fare_List) {
    // console.log(cat_id,"called",Est_Fare_List,Est_Fare_List[2])
    const fare = Est_Fare_List[cat_id]?.trip_pay_amount
    return fare ;
};


  // Format timestamp
 export const  formatTimestamp = function (isoTimestamp) {
    if (!isoTimestamp) return "Invalid Timestamp";
    const date = new Date(isoTimestamp);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }




//  // multiple  user export
//  export const exportToPDF = async (users) => {
//   console.log("click");

//   const { jsPDF } = await import("jspdf"); // Dynamic import
//   const autoTable = (await import("jspdf-autotable")).default; // Ensure autoTable is loaded

//   const doc = new jsPDF();
//   doc.text("Users List", 14, 10);

//   const tableColumn = ["Name", "Email", "Phone", "Website"];
//   const tableRows = users.map((user) => [
//     user.name,
//     user.email,
//     user.phone,
//   ]);

//   autoTable(doc, {  // Use autoTable with doc as the first argument
//     head: [tableColumn],
//     body: tableRows,
//     startY: 20,
//   });

//   doc.save("Users_List.pdf");
// };
export const exportToPDF = async (users) => {


  const { jsPDF } = await import("jspdf"); // Dynamic import for jsPDF
  const autoTable = (await import("jspdf-autotable")).default; // Ensure autoTable is loaded

  const doc = new jsPDF();
  doc.text("Users List with Profiles", 14, 10);

  const tableColumn = ["Name", "Email", "Phone", "Profile Details"];
  const tableRows = users.map((user) => [
    user.name,
    user.email,
    user.phone,
    user.profile
      ? Object.entries(user.profile)
          .filter(([key]) => key.startsWith("question")) // Get only question fields
          .map(([_, value],i) => `Question ${i+1} :- ${value?.question || "N/A"} \nAnswer :- ${value?.answer || "N/A"}`)
          // .map(([_, value]) => `${_} :- ${value?.question || "N/A"} \nAnswer:- ${value?.answer || "N/A"}`)
          .join("\n") // Join all Q&A pairs into a single column
      : "No Profile",
  ]);

  autoTable(doc, {
    head: [tableColumn],
    body: tableRows,
    startY: 20,
    styles: { fontSize: 8, cellPadding: 2 },
  });

  doc.save("Users_List.pdf");
};


//  // multiple  user export in csv
//  export const exportToCSV = async (users) => {
//   if (!users.length) return alert("No data to export!");

//   const csvHeaders = ["Name,Email,Phone"]; // Column Headers
//   const csvRows = users.map(user => 
//     [user.name, user.email, user.phone, ].join(",") // Convert to CSV format
//   );

//   const csvContent = [csvHeaders, ...csvRows].join("\n"); // Merge headers & data
//   const blob = new Blob([csvContent], { type: "text/csv" });
//   const url = URL.createObjectURL(blob);

//   const a = document.createElement("a");
//   a.href = url;
//   a.download = "Users_List.csv";
//   document.body.appendChild(a);
//   a.click();
//   document.body.removeChild(a);
// };
export const exportToCSV = async (users) => {
  if (!users.length) return alert("No data to export!");

  const csvHeaders = ["S. No", "Name", "Email", "Phone", "Profile Question", "Profile Answer"]; // Headers with separate columns

  let csvRows = [];
  users.forEach((user, index) => {
    const baseInfo = [index + 1, user.name, user.email, user.phone]; // S. No and User Info

    if (user.profile) {
      const profileEntries = Object.entries(user.profile)
        .filter(([key]) => key.startsWith("question")) // Filter only question fields
        .map(([_, value]) => [value?.question || "N/A", value?.answer || "N/A"]); // Extract question & answer

      profileEntries.forEach(([question, answer], i) => {
        csvRows.push([...baseInfo, question, answer].join(",")); // Add each Q&A in separate columns
        if (i === 0) baseInfo.fill(""); // Empty user details for subsequent profile rows
      });
    } else {
      csvRows.push([...baseInfo, "No Profile", ""].join(",")); // Single row if no profile exists
    }
  });

  const csvContent = [csvHeaders.join(","), ...csvRows].join("\n"); // Merge headers & data
  const blob = new Blob([csvContent], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "Users_List.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};


// single user export
// export  const exportUserToPDF = async (user) => {
//     if (!user) {
//       console.error("User data is missing");
//       return;
//     }
  
//     console.log("Exporting user:", user);
  
//     const { jsPDF } = await import("jspdf");
//     const autoTable = (await import("jspdf-autotable")).default;
  
//     const doc = new jsPDF();
//     doc.text(`User Details: ${user.name}`, 14, 10);
  
//     const tableColumn = ["Field", "Value"];
//     // const tableRows = [
//     //   ["Name", user.name],
//     //   ["Email", user.email],
//     //   ["Phone", user.phone],
//     //   [user?.question1?.question, user.question1?.answer],
//     //   [user?.question2?.question, user.question2?.answer],
//     //   [user?.question3?.question, user.question3?.answer],
//     //   [user?.question4?.question, user.question4?.answer],
//     //   [user?.question5?.question, user.question5?.answer],
//     //   [user?.question6?.question, user.question6?.answer],
//     //   [user?.question7?.question, user.question7?.answer],
//     //   [user?.question8?.question, user.question8?.answer],
//     //   [user?.question9?.question, user.question9?.answer],
//     //   [user?.question10?.question, user.question10?.answer],
   
//     // ];
//     const tableRows = [
//       ["Name", user.name, "Email", user.email],
//       ["Phone", user.phone, user?.question1?.question, user?.question1?.answer],
//       [user?.question2?.question, user?.question2?.answer, user?.question3?.question, user?.question3?.answer],
//       [user?.question4?.question, user?.question4?.answer, user?.question5?.question, user?.question5?.answer],
//       [user?.question6?.question, user?.question6?.answer, user?.question7?.question, user?.question7?.answer],
//       [user?.question8?.question, user?.question8?.answer, user?.question9?.question, user?.question9?.answer],
//       [user?.question10?.question, user?.question10?.answer, "", ""], // Handle odd items
//     ];
    
  
//     autoTable(doc, {
//       head: [tableColumn],
//       body: tableRows,
//       startY: 20,
//     });
  
//     doc.save(`${user.name}_Details.pdf`);
//   };

export const exportUserToPDF = async (user) => {
  if (!user) {
    console.error("User data is missing");
    return;
  }

  console.log("Exporting user:", user);

  const { jsPDF } = await import("jspdf");
  const autoTable = (await import("jspdf-autotable")).default;

  const doc = new jsPDF();
  doc.text(`User Details: ${user.name}`, 14, 10);

  // Define table headers
  const tableColumn = ["Field", "Value"];

  // Prepare data with sub-columns
  const tableRows = [];

  // Add Basic Details
  tableRows.push(["Name", user.name || "-"]);
  tableRows.push(["Email", user.email || "-"]);
  tableRows.push(["Phone", user.phone || "-"]);

  // Add questions inside a single column (nested format)
  tableRows.push(["Questions & Answers", ""]); // Header row for Q&A
  for (let i = 1; i <= 10; i++) {
    const question = user[`question${i}`]?.question || "-";
    const answer = user[`question${i}`]?.answer || "-";
    tableRows.push([`  Question: ${question}`, `Answer: ${answer}`]); // Indent questions for clarity
  }

  // Generate the PDF table
  autoTable(doc, {
    head: [tableColumn],
    body: tableRows,
    startY: 20,
    styles: { cellPadding: 2, fontSize: 10 },
  });

  // Save the PDF
  doc.save(`${user.name}_Details.pdf`);
};

  





// module.exports = {
//     getEstimatedFare,
//     formatTimestamp,
// };
# Google Apps Script Instructions

Please follow these steps to connect your widget to the Google Sheet.

## 1. Setup the Google Sheet

1. Open your Google Sheet: [https://docs.google.com/spreadsheets/d/15Vefmiv_xlUfLfQgSxrpc6zhYp09Hb0T4yUFuh7KIGo/edit](https://docs.google.com/spreadsheets/d/15Vefmiv_xlUfLfQgSxrpc6zhYp09Hb0T4yUFuh7KIGo/edit)
2. In the first row (headers), add the following column names:
   - Cell A1: **Timestamp**
   - Cell B1: **Name**
   - Cell C1: **Mobile Number**
   - Cell D1: **Roll Number**
   - Cell E1: **Status**

## 2. Add the Apps Script Code

1. In your Google Sheet, click on **Extensions** in the top menu and select **Apps Script**.
2. Delete any existing code in `Code.gs` and paste the following code:

```javascript
const SHEET_NAME = 'Sheet1'; // Change this if your sheet tab has a different name

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    
    // Extract data from the incoming POST request
    const name = e.parameter.name;
    const mobile = e.parameter.mobile;
    const rollNumber = e.parameter.rollNumber;
    const status = e.parameter.status;
    const timestamp = new Date();
    
    // Append the data as a new row in the sheet
    sheet.appendRow([timestamp, name, mobile, rollNumber, status]);
    
    // Return a success response
    return ContentService.createTextOutput(JSON.stringify({"result": "success"}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return an error response if something goes wrong
    return ContentService.createTextOutput(JSON.stringify({"result": "error", "error": error.message}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Handle GET requests (optional, but good for testing)
function doGet(e) {
  return ContentService.createTextOutput("The web app is running properly.");
}
```

## 3. Deploy the Script

1. Click on the **Deploy** button at the top right of the Apps Script editor.
2. Select **New deployment**.
3. Click the gear icon ⚙️ next to "Select type" and choose **Web app**.
4. Fill in the details:
   - **Description**: Result Checker Form
   - **Execute as**: Me
   - **Who has access**: Anyone
5. Click **Deploy**.
6. Google will ask you to authorize the script. Click **Authorize access**, select your Google account, click **Advanced**, and then click **Go to [Project Name] (unsafe)**. Allow the required permissions.
7. Once deployed, you will get a **Deployment ID** and a **Web app URL**.

Copy the **Deployment ID** and share it with me!

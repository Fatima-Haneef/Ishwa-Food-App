# How to Start the Application

## Step 1: Start the Backend Server

1. Open a terminal/command prompt
2. Navigate to the backend folder:

   ```bash
   cd backend
   ```

3. Install dependencies (if not already installed):

   ```bash
   npm install
   ```

4. Start the backend server:

   ```bash
   npm start
   ```

   You should see:

   ```
   🚀 Server is running on port 5000
   ```

   **Note:** The server will work even if MongoDB is not connected. It will use static food data.

## Step 2: Start the Frontend Server

1. Open a **NEW** terminal/command prompt (keep the backend running)
2. Navigate to the my-app folder:

   ```bash
   cd my-app
   ```

3. Install dependencies (if not already installed):

   ```bash
   npm install
   ```

4. Start the React app:

   ```bash
   npm start
   ```

   The browser should automatically open to `http://localhost:3000`

## Troubleshooting

### If you see "No food items available":

1. **Check if backend is running:**

   - Open browser and go to: `http://localhost:5000/api/food/foodData`
   - You should see JSON data with food items
   - If you see an error, the backend is not running

2. **Check backend console:**

   - Look for errors in the backend terminal
   - Make sure port 5000 is not already in use

3. **Check frontend console:**
   - Open browser DevTools (F12)
   - Check the Console tab for errors
   - Check the Network tab to see if the API call is failing

### Quick Test

To test if the backend is working, run:

```bash
cd backend
node test-server.js
```

Then visit `http://localhost:5000/api/food/foodData` in your browser.

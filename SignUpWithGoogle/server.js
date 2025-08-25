import express from "express";
import axios from "axios";
import "dotenv/config";
import path from "path";
import { google } from "googleapis"
import cors from "cors"

const app = express();

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
app.use(cors({ origin: "*" }))

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const REDIRECT_URI = "<http://localhost:3000/auth/google/callback>";

app.get("/", (req, res) => {
  res.render("login");
});

// // Initiates the Google Login flow
// app.get("/auth/google", (req, res) => {
//   const url = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}&response_type=code&scope=profile email`;
//   res.redirect(url);
// });

// // Callback URL for handling the Google Login response
// app.get("/auth/google/callback", async (req, res) => {
//     console.log("hiiiiiiii");

//   const { code } = req.query;

//   try {
//     // Exchange authorization code for access token
//     const { data } = await axios.post("<https://oauth2.googleapis.com/token>", {
//       client_id: CLIENT_ID,
//       client_secret: CLIENT_SECRET,
//       code,
//       redirect_uri: REDIRECT_URI,
//       grant_type: "authorization_code",
//     });

//     const { access_token, id_token } = data;

//     // Use access_token or id_token to fetch user profile
//     const { data: profile } = await axios.get(
//       "<https://www.googleapis.com/oauth2/v1/userinfo>",
//       {
//         headers: { Authorization: `Bearer ${access_token}` },
//       }
//     );

//     // Code to handle user authentication and retrieval using the profile data

//     res.redirect("/");
//   } catch (error) {
//     console.error("Error:", error.response.data.error);
//     res.redirect("/login");
//   }
// });

// // Logout route
// app.get("/logout", (req, res) => {
//   // Code to handle user logout
//   res.redirect("/login");
// });

const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  REDIRECT_URI
);

const scopes = ["profile", "email"];

app.get("/google", (req, res) => {
  const authUrl = oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: scopes,
  });
  res.redirect(authUrl);
});

app.get("/google/callback", async (req, res) => {
  const { code } = req.query;
  try {
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);

    const people = google.people({ version: "v1", auth: oauth2Client });
    const { data } = await people.people.get({
      resourceName: "people/me",
      personFields: "emailAddresses,names,photos",
    });

    // Process user data (e.g., save to database, create session)
    console.log(data);
    res.send("Authentication successful! Check the console for user data.");
  } catch (error) {
    console.error("Error retrieving access token:", error);
    res.send("Authentication failed.");
  }
});

app.listen(3000, () => {
  console.log(`Server Listening on: http://localhost:3000`);
});

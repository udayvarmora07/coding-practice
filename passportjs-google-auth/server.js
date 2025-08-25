import express from "express";
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth2";
import "dotenv/config";
import cookieSession from "cookie-session";
import { createClient } from "redis"
import { RedisStore } from "connect-redis";
import session from "express-session";

const app = express();
const PORT = 3000;
const redisClient = createClient()
redisClient.connect().then(() => {
  console.log("Redis connected successfully!");
}).catch((err) => {
  console.log("Error: ", err);
})
const redisStore = new RedisStore({
  client: redisClient
})

// app.use(
//   cookieSession({
//     name: "google-auth-session",
//     keys: ["key1", "key2"],
//   })
// );

app.use(session({
  store: redisStore,
  resave: false,
  saveUninitialized: false,
  secret: 'mySecretKey',
  cookie: {
    httpOnly: true,
    secure: false,
    maxAge: 1000*60*10
  }
}))

app.use(function (request, response, next) {
  if (request.session && !request.session.regenerate) {
    request.session.regenerate = (cb) => {
      cb();
    };
  }
  if (request.session && !request.session.save) {
    request.session.save = (cb) => {
      cb();
    };
  }
  next();
});
app.use(passport.initialize());
app.use(passport.session());

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((user, done) => {
  done(null, user);
});

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "http://localhost:3000/auth/callback",
      passReqToCallback: true,
    },
    function (request, accessToken, refreshToken, profile, done) {
      return done(null, profile);
    }
  )
);

app.get("/", (req, res) => {
  res.send("<button><a href='/auth'>Login with google</a></button>");
});

app.get(
  "/auth",
  passport.authenticate("google", {
    scope: ["email", "profile"],
  })
);

app.get(
  "/auth/callback",
  passport.authenticate("google", {
    successRedirect: "/auth/callback/success",
    failureRedirect: "/auth/callback/failure",
  })
);

app.get("/auth/callback/success", (req, res) => {
  if (!req.user) {
    res.redirect("/auth/callback/failure");
  }
  res.send("Welcome " + req.user.email);
});

app.get("/auth/callback/failure", (req, res) => {
  res.send("Error");
});

app.listen(PORT, () => {
  console.log(`Server Listening on http://localhost:3000`);
});

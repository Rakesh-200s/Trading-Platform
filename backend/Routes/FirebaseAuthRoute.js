
const express = require("express");
const adminAuth = require("../firebaseAdmin");

const router = express.Router();

router.post("/session", async (req, res) => {
  try {
    const { idToken } = req.body;

    if (!idToken) {
      return res.status(400).json({
        message: "Firebase ID token is required",
      });
    }

    // Verify the Firebase ID token
    await adminAuth.verifyIdToken(idToken);

    // Create a session cookie valid for 5 days
    const expiresIn = 5 * 24 * 60 * 60 * 1000;

    const sessionCookie = await adminAuth.createSessionCookie(
      idToken,
      { expiresIn }
    );

    res.cookie("session", sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: expiresIn,
      path: "/",
    });

    return res.status(200).json({
      message: "Session created successfully",
    });
  } catch (error) {
    console.error("Session creation failed:", error);

    return res.status(401).json({
      message: "Authentication failed",
    });
  }
});

//

router.get("/verify", async (req, res) => {
  try {
    const sessionCookie = req.cookies.session;

    if (!sessionCookie) {
      return res.status(401).json({
        authenticated: false,
        message: "No active session",
      });
    }

    // Verify the session cookie with Firebase
    const decodedClaims = await adminAuth.verifySessionCookie(
      sessionCookie,
      true
    );

    return res.status(200).json({
      authenticated: true,
      user: {
        uid: decodedClaims.uid,
        email: decodedClaims.email,
      },
    });
  } catch (error) {
    return res.status(401).json({
      authenticated: false,
      message: "Invalid or expired session",
    });
  }
});

module.exports = router;

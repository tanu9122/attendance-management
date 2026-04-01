const isAdmin = (req, res, next) => {
    console.log("USER:",req.user)
  if (req.user.role?.toLowerCase() !== "admin") {
    return res.status(403).json({ message: "Not allowed" });
  }
  next();
};

export default isAdmin
export const validateSignup = (req, res, next) => {

  const { email, password, phone } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      error: "Email and password are required"
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return res.status(400).json({
      error: "Invalid email format"
    });
  }

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  if (!passwordRegex.test(password)) {
    return res.status(400).json({
      error:
        "Password must contain uppercase, lowercase, number and special character"
    });
  }

  if (phone) {

    const phoneRegex = /^(\+639|09)\d{9}$/;

    if (!phoneRegex.test(phone)) {
      return res.status(400).json({
        error: "Invalid Philippine phone number"
      });
    }

  }

  next();

};
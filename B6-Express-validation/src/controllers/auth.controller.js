const authController = (req, res) => {
  const { email, phone, password } = req.body;

  const arr = [];

  if (!email) {
    error.push({
      field: "email",
      message: "Email is required",
    });
  }
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (email && !emailRegex.test(email)) {
    error.push({
      field: "email",
      message: "Invalid email address",
    });
  }

  if (!phone) {
    error.push({
      field: "phone",
      message: "phone number is required",
    });
  }

  const phoneRegex = /^(?:\+91[\-\s]?|91[\-\s]?|0)?[6-9]\d{9}$/;

  if (phone && !phoneRegex.test(phone)) {
    error.push({
      field: "phone",
      message: "invalid phone number",
    });
  }

  if (!password && password.trim()) {
    error.push({
      field: "password",
      message: "password is required",
    });
  }
  if (password.trim().length < 6) {
    error.push({
      field: "password",
      message: "password must contain minimum 6 character",
    });
  }
};

export default authController;

const validator = require("validator");

const ALLOWED_SIGNUP_FIELDS = [
  "firstName",
  "lastName",
  "emailId",
  "password",
  "gender",
  "age",
  "photoUrl",
  "about",
  "skills",
];

const validateSignUpData = (req) => {
  const data = req.body;

  const isCreationAllowed = Object.keys(data).every((k) =>
    ALLOWED_SIGNUP_FIELDS.includes(k),
  );
  if (!isCreationAllowed) {
    throw new Error("User Creation not allowed");
  }
  if (data?.skills?.length > 10) {
    throw new Error("Skills cannot be more than 10");
  }

  const { firstName, lastName, emailId, password } = data;
  if (!firstName || !lastName) {
    throw new Error("Name is not valid!");
  } else if (!validator.isEmail(emailId)) {
    throw new Error("Email is not valid!");
  } else if (!validator.isStrongPassword(password)) {
    throw new Error("Please enter a strong Password!");
  }
};

const validateEditProfileData = (req) => {
  const allowedEditFields = [
    "firstName",
    "lastName",
    "emailId",
    "photoUrl",
    "gender",
    "age",
    "about",
    "skills",
  ];

  const isEditAllowed = Object.keys(req.body).every((field) =>
    allowedEditFields.includes(field),
  );

  return isEditAllowed;
};

module.exports = {
  validateSignUpData,
  validateEditProfileData,
};

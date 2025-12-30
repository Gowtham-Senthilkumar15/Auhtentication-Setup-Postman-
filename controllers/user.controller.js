const { usersDB } = require("../db/couch");

// READ
exports.getProfile = async (req, res) => {
  const user = await usersDB.get(req.user.id);
  delete user.password;
  res.json(user);
};

// UPDATE
exports.updateProfile = async (req, res) => {
  const user = await usersDB.get(req.user.id);
  const updatedUser = { ...user, ...req.body };
  await usersDB.insert(updatedUser);
  res.json({ message: "Profile updated" });
};

// DELETE
exports.deleteProfile = async (req, res) => {
  const user = await usersDB.get(req.user.id);
  await usersDB.destroy(user._id, user._rev);
  res.json({ message: "Profile deleted" });
};

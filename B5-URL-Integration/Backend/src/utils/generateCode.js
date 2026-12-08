const generateCode = () => {
  const mainString =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123465789";

  let shortCode = "";

  for (let i = 0; i < 6; i++) {
    shortCode += mainString.charAt(Math.floor(Math.random() * 62));
  }

  //   console.log(shortCode);
  return shortCode;
};

generateCode();

export default generateCode;

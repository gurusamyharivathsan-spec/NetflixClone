export const validateData = (email, password) => {
  const validEmail = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(
    email,
  );
  const validPassword =
    /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$/.test(password);
  if (!validEmail) return "Email ID is invalid. Provide Valid email.";
  if (!validPassword) return "Password is invalid. Check your password.";
  return null;
}
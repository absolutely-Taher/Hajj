export default function handler(req, res) {
  const token = req.cookies.token;
  if (!token) return res.status(401).end();

  // Simulate decoding the token
  const user = { id: "1", name: "John Doe", email: "john@example.com" };

  res.status(200).json(user);
}

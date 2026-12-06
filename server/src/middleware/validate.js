export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body)
  if (!result.success) {
    const errors = {}
    for (const issue of result.error.issues) {
      const key = issue.path.join(".") || "_"
      if (!errors[key]) errors[key] = issue.message
    }
    return res.status(400).json({ message: "Confira os campos destacados.", errors })
  }
  req.body = result.data
  next()
}

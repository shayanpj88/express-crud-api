const notFound = (req, res, next) => {
  const error = new Error("the route is not found");
  error.status = 404;
  next(error);
};

export default notFound;

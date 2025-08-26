let posts = [
  { id: 1, title: "Post 1" },
  { id: 2, title: "Post 2" },
  { id: 3, title: "Post 3" },
];

// @desc  Get all posts
// @route Get /api/posts
export const getAllPosts = (req, res) => {
  //Sample link: http://localhost:8000/api/posts?limit=2
  const limit = parseInt(req.query.limit);
  // if there is limit
  if (!isNaN(limit) && limit > 0) {
    return res.status(200).json(posts.slice(0, limit));
  }
  //else return all posts
  res.status(200).json(posts);
};

// @desc  Get single post
// @route Get /api/posts/:id
export const getPost = (req, res, next) => {
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);
  if (!post) {
    const error = new Error(`A post with the id of ${id} was not found`);
    error.status = 404;
    next(error);
  }
  res.status(200).json(post);
};

// @desc  Create new post
// @route POST /api/posts
export const createPost = (req, res, next) => {
  const newPost = {
    id: posts.length + 1,
    title: req.body.title,
  };
  if (!newPost.title) {
    const error = new Error("Include a title");
    error.status = 400;
    return next(error);
  }
  posts.push(newPost);
  res.status(201).json(posts);
};

// @desc  Update a post
// @route PUT /api/posts/:id
export const updatePost = (req, res, next) => {
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);
  if (!post) {
    const error = new Error(`A post with the id of ${id} was not found`);
    error.status = 404;
    next(error);
  }
  post.title = req.body.title;
  res.status(200).json(posts);
};

// @desc  Delete a post
// @route Delete /api/posts/:id
export const deletePost = (req, res, next) => {
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);
  if (!post) {
    const error = new Error(`A post with the id of ${id} was not found`);
    error.status = 404;
    next(error);
  }
  posts = posts.filter((post) => post.id !== id);
  res.status(200).json(posts);
};

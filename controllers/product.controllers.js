const getAll = (req, res) => {
  res.send("Fetching all products");
};

const getOne = (req, res) => {
  res.send("Adding the new product");
};

const create = (req, res) => {
  const id = parseInt(req.params.id);
  res.send(`Fetching product with ID: ${id}`);
};

module.exports = { getAll, getOne, create };

const checkBody = (req, res, next) => {
  if (req.body) {
    next();
  } else {
    res.status(401).sned('missing fields');
  }
};
export default checkBody;

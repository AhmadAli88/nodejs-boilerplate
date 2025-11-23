const { errorWrapper } = require('@helpers/errorWrapper');

const handleTryCatch = (fn) => async (req, res, next) => {
  try {
    await fn(req, res, next);
  } catch (err) {
    const handledError = errorWrapper(err);
    res
      .status(handledError.errorCode)
      .json(handledError.getFormattedResponse());
  }
};

module.exports = {
  handleTryCatch,
};

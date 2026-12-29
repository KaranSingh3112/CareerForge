function errorHandler(error, req, res, next) {
    if (error.code === 11000) {
        return res.status(409).json({message: "That email is already registered."});
    }

    if(error.name === "ValidationError" || error.type === "entity.parse.failed"){
        return res.status(400).json({message: "Invalid input."});
    }
    console.error(error.name, error.message);
    res.status(500).json({message: "Something went wrong."})
}

export default errorHandler;
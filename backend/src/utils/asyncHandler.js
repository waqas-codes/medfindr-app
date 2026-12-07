const asyncHandler = (func) => async (req, res, next) => {
    try {
        await func(req, res, next)
    } catch (error) {
        console.log(`Actual error ${error}`)
        res.status(500).json({
            statusCode: error.statusCode || 500,
            message: error.message,
            success: false
        })
    }
}

export default asyncHandler
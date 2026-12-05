const asyncHandler = (func) => async (req, res, next) => {
    try {
        
    } catch (error) {
        console.log(`Actual error ${error}`)
        res.status(500).json({
            
            message: error.message,
            success: false
        })
    }
}

export default asyncHandler
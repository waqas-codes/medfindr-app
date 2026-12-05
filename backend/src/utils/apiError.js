class apiError extends Error {
    constructor(
        message= " something went wrong",
        statusCode,
        errors=[],
        stack=""
    ){
        super(message)
        this.statusCode = statusCode
        this.data = null
        this.success = false,
        this.errors = errors

        if(stack){
            this.stack = stack
        }else{
            Error.captureStackTracer(this, this.constructor)
        }
    }
}

export {apiError}
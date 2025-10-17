export const protect= (req,res,next) => {
    console.log(req.headers.authorization);

    console.log(authToken)
    if(!authToken){
        res.status(400).send({msg: 'Token not found'})
    }

    next()

}

export const adminOnly = (req,res,next) =>{


    next()
}
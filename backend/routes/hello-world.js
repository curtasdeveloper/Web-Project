export default function helloWorld(req, res) {
    res.send({
        message: "Hello World, it was a successful GET request!",
        status: 200,
    })
}
 
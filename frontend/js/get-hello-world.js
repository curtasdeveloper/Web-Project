export default async function getIntroductionMessage(endpoint) {
    try {
        const url = new URL(endpoint)
        const request = new Request(url, {
            method: "GET"
        })
        const response = await fetch(request)
        if (!response.ok) throw new Error("Unsuccessful GET request!")
        const data = await response.json()
        console.log(data)
    } catch (error) {
        console.log("Error:", error.message)
    }
}
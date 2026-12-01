const groqSDK = require('groq-sdk')
require('dotenv').config()

let client = new groqSDK({
    apiKey: process.env.groq_api_key

})

exports.chatbot = async (req, res) => {
    try {
        let { query } = req.body

        const chatCompletion = await client.chat.completions.create({
            messages: [{ role: 'user', content: query }],
            model: 'openai/gpt-oss-20b',
        });
        console.log(chatCompletion.choices[0].message)


        res.json({ message: "success", response: chatCompletion.choices[0].message })

    } catch (e) {
        res.status(500).json({ message: 'error', error: e })
    }


}
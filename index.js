// Cannot find module 'readline/promises' or its corresponding type declarations.

// import { ChatGroq } from "@langchain/groq"
// import dotenv from "dotenv"
// import rl from "readline.promises"
// import { stdin as input, stdout as output } from "process"
// dotenv.config()
// const readline = rl.createInterface({ input, output });
// const llm = new ChatGroq({
//     model: "openai/gpt-oss-120b",
//     apiKey: process.env.GROQ_API_KEY,
// })

// while (true) {
//     const prompt = await readline.question("Enter your prompt: ");

//     const response = await llm.stream(
//         [
//             {
//                 role: "user",
//                 content: prompt,
//             },
//         ]);
//     for await (const chunk of response) {
//         process.stdout.write(chunk.content)
//     }

//     process.stdout.write("\n\n")
// }

import { ChatGroq } from "@langchain/groq"
import dotenv from "dotenv"
import { createInterface } from "node:readline/promises"
import { stdin as input, stdout as output } from "process"

dotenv.config()

const readline = createInterface({ input, output });

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY,
})

while (true) {
    const prompt = await readline.question("Enter your prompt: ");

    const response = await llm.stream(
        [
            {
                role: "user",
                content: prompt,
            },
        ]);

    for await (const chunk of response) {
        process.stdout.write(chunk.content)
    }

    process.stdout.write("\n\n")
}

// right code 
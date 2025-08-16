import { Builder } from "./builder"

export const xFmre = () => {
    const config = useRuntimeConfig()
    const { VUE_APP_API_BASE: url } = process.env

    const builder = new Builder({
        baseURL: url,
        withCredentials: false,
        headers: { "Content-Type": "application/json" },
        details: { version: "1.0.0" } 
    });

    return {
        // example: { create: ({ payload, httpQuery }) => builder.exec({ url: "ENDPOINT_API_ICI", method: "POST", payload }). },
    }
}

import axios from "axios";
export async function getQuote() {
  try {
    const res = await axios.get("https://api.quotable.io/random", {
      params: { tags: "technology|inspirational|success|wisdom", minLength: 50, maxLength: 140 },
    });
    return { content: res.data.content, author: res.data.author };
  } catch {
    return { content: "First, solve the problem. Then, write the code.", author: "John Johnson" };
  }
}

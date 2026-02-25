import dotenv from "dotenv";
dotenv.config();

const BASE = `http://localhost:${process.env.PORT}`;

async function api(method: string, path: string, body?: any) {

    const url = `${BASE}${path}`;
    const opts: RequestInit = {
        method,
        headers: { "Content-Type": "application/json" }
    }

    if (body) opts.body = JSON.stringify(body);

    const res = await fetch(url, opts);
    const data = await res.json();

    if (!res.ok) {
        throw new Error(res.statusText);
    }

    return data;
}

async function main() {

    console.log(await api("GET", "/"));

    const data = await api("POST", "students", {
        studentId: "JULIAN1",
        name: {first: "Julian", last: "R"},
        grade: 10,
        email: "julianr@es.com"
    });

    console.log(await api("GET", "/students/JULIAN1"));
}

main().catch((err) => {
    console.log(err);
    process.exit(1);
});
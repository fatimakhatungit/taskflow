# L2B8 Taskflow, Module 19 Part 1

Level 2 Batch 8, Mission 4. **Module 19 এর ভিডিও 19-1 থেকে 19-6** শেষে আমাদের Taskflow project যেমন হয়, ঠিক তেমন।

কোড মেলাতে, বা আটকে গেলে নতুন করে শুরু করতে এটা ব্যবহার করুন।

## এতে কী আছে

- তিনটা Users endpoint: create, list, get one (নিচে table)
- 4-layer structure: routes, controller, service, repository
- একই email দ্বিতীয়বার দিলে `409 Conflict`
- `postman/` ফোল্ডারে ready collection ও environment (৬টা request, সবগুলোর test আছে)

## কোন ভিডিওতে কী তৈরি হয়

| ভিডিও | কী                                    | File                                                 |
| ----- | ------------------------------------- | ---------------------------------------------------- |
| 19-2  | REST, status code, Postman setup      | `postman/`                                           |
| 19-3  | তিনটা route, ইচ্ছে করেই সব এক ফাইলে      | `src/app.ts` (পুরনো রূপটা নিচে আছে)                     |
| 19-4  | Repository, database এর একমাত্র দরজা     | `src/modules/user/user.repository.ts`                |
| 19-5  | Service, business rule                | `src/modules/user/user.service.ts`                   |
| 19-6  | Controller আর routes, `app.ts` পরিষ্কার | `user.controller.ts`, `user.routes.ts`, `src/app.ts` |

## API

| Method | URL              | কী করে                      |
| ------ | ---------------- | --------------------------- |
| GET    | `/`              | server চলছে কিনা             |
| POST   | `/api/users`     | নতুন user (name, age, email) |
| GET    | `/api/users`     | সব user                     |
| GET    | `/api/users/:id` | একজন user                   |

## এখনো যা নেই (Part 2 তে আসবে)

- Update আর Delete endpoint। Repository তে `update` আর `remove` লেখা আছে, কিন্তু route এখনো নেই।
- Validation। তাই অসম্পূর্ণ data পাঠালে `500` আর HTML error আসে, আর ভুল data (ফাঁকা নাম, মাইনাস বয়স) database এ ঢুকে যায়। এটা আপনার ভুল না, 19-3 এর সমস্যার তালিকার বাকি অংশ।

## Database তৈরি (একবারই)

আপনার PostgreSQL-এ `taskflow` নামে একটা database লাগবে। pgAdmin-এর Query Tool বা `psql` এ চালান:

```sql
CREATE DATABASE taskflow;
```

Neon (free cloud database) ব্যবহার করলে সেখানে একটা project বানিয়ে connection string কপি করুন।

## `.env` ফাইল

`.env.example` কপি করে `.env` বানান, তারপর `DATABASE_URL` এ নিজের password আর database নাম বসান:

```env
DATABASE_URL=postgresql://postgres:আপনার_password@localhost:5432/taskflow
PORT=9000
```

`.env` কখনো GitHub-এ push করবেন না। `.gitignore` এটা আগেই আটকে রাখে।

## চালানোর ধাপ

```bash
git clone https://github.com/Apollo-Level2-Web-Dev/L2B8-taskflow-module-19-part-1.git
cd L2B8-taskflow-module-19-part-1
cp .env.example .env        # Windows PowerShell-এ: Copy-Item .env.example .env
# .env খুলে DATABASE_URL ঠিক করুন
bun install
bun run db:migrate
bun run dev
```

## Postman

1. Postman খুলে **Import** চাপুন।
2. `postman/taskflow.postman_collection.json` আর `postman/taskflow.local.postman_environment.json` দুটোই import করুন।
3. ডান উপরের environment dropdown থেকে **Taskflow — Local** বেছে নিন (`baseUrl` = `http://localhost:9000`)। `.env`-এ অন্য `PORT` দিলে `baseUrl` ও বদলান।
4. Server চালু রেখে collection এ right click করে **Run collection** দিন। সব test সবুজ হওয়া উচিত। প্রতিবার চালালে database এ একটা নতুন user যোগ হয়।

## Scripts

| Command               | কী করে                                                 |
| --------------------- | ------------------------------------------------------ |
| `bun run dev`         | Development server চালু করে। file বদলালে নিজে restart হয়। |
| `bun run db:generate` | schema থেকে migration SQL ফাইল বানায়।                     |
| `bun run db:migrate`  | migration গুলো database-এ apply করে (table তৈরি হয়)।    |
| `bun run db:studio`   | Drizzle Studio খোলে (browser-এ database দেখা ও বদলানো)।  |
| `bun run check`       | Biome দিয়ে format আর lint যাচাই।                         |
| `bun run check:write` | Biome যা নিজে ঠিক করতে পারে ঠিক করে দেয়।                 |
| `bun run lint`        | শুধু lint।                                               |
| `bun run format`      | পুরো project format করে।                                |

## ফোল্ডার structure

```
src/
  config/env.ts
  db/                        connection ও users schema
  modules/user/
    user.routes.ts           কোন URL আর method
    user.controller.ts       request নেওয়া, response দেওয়া
    user.service.ts          business rule
    user.repository.ts       database query
  app.ts, server.ts
drizzle/                     migration
postman/                     collection ও environment
```

## সাধারণ সমস্যা

| যা দেখছেন                                             | কারণ ও সমাধান                                                                                                                                |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL is missing in .env`                    | `.env` ফাইল নেই বা `DATABASE_URL` লেখা নেই। `.env.example` থেকে কপি করুন।                                                                     |
| `password authentication failed for user "postgres"` | `DATABASE_URL`-এ ভুল password।                                                                                                             |
| `connect ECONNREFUSED 127.0.0.1:5432`                | PostgreSQL চালু নেই, বা port ভুল। Windows-এ `::1:5432` বা `AggregateError [ECONNREFUSED]` ও আসতে পারে, মানে একই কারণ।                             |
| `database "taskflow" does not exist`                 | আগে `CREATE DATABASE taskflow;` চালান, বা URL-এর database নাম মেলান।                                                                           |
| `relation "users" does not exist`                    | `bun run db:migrate` চালানো হয়নি।                                                                                                           |
| `relation "users" already exists`                    | table আগে থেকেই আছে, কিন্তু এই project এর migration এর হিসাব সেখানে নেই। একটা নতুন খালি database বানিয়ে `.env` এ তার নাম দিন, তারপর আবার migrate করুন। |
| `EADDRINUSE` (port already in use)                   | আগের server এখনো চলছে। সেটা বন্ধ করুন, নাহলে `.env`-এ `PORT` বদলান।                                                                            |

## 19-3 এর `app.ts` (এক ফাইলে সব)

19-6 এ এই কোড ভাগ হয়ে যায়, তাই project এ আর নেই। 19-3 এর সাথে মেলাতে চাইলে দেখুন:

<details>
<summary>19-3 শেষে <code>src/app.ts</code></summary>

```ts
import cookieParser from "cookie-parser"
import cors from "cors"
import { eq } from "drizzle-orm"
import express, { type Request, type Response } from "express"
import { db } from "./db/index"
import { usersTable } from "./db/schema/users"

export const app = express()

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
}

app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is root route",
		author: "PH",
	})
})

app.get("/api/users", async (_req: Request, res: Response) => {
	const users = await db.select().from(usersTable)
	res.status(200).json({
		success: true,
		message: "Users retrieved successfully",
		data: users,
	})
})

app.post("/api/users", async (req: Request, res: Response) => {
	const [user] = await db.insert(usersTable).values(req.body).returning()
	res.status(201).json({
		success: true,
		message: "User created successfully",
		data: user,
	})
})

app.get("/api/users/:id", async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id))

	if (!user) {
		res.status(404).json({ success: false, message: "User not found" })
		return
	}

	res.status(200).json({
		success: true,
		message: "User retrieved successfully",
		data: user,
	})
})
```

</details>

## 19-3 এর Postman request (হাতে লিখে চেষ্টা করার জন্য)

সবগুলো `POST {{baseUrl}}/api/users`, Body থেকে raw আর JSON:

| কী পরীক্ষা      | Body                                                           | 19-3 এর কোডে | এই project এ (19-6 এর পর)       |
| ------------- | -------------------------------------------------------------- | ------------ | ------------------------------- |
| ঠিক data      | `{ "name": "Rahim", "age": 25, "email": "rahim@example.com" }` | `201`        | `201`                           |
| একই email আবার | উপরেরটাই আবার পাঠান                                                | `500`        | `409`                           |
| অসম্পূর্ণ data   | `{ "name": "Karim" }`                                          | `500`, HTML  | `500`, HTML (Part 2 তে ঠিক হবে) |
| আবর্জনা data    | `{ "name": "   ", "age": -5, "email": "abc" }`                 | `201`        | `201` (Part 2 তে ঠিক হবে)       |

শেষের test এর row টা পরে Drizzle Studio (`bun run db:studio`) থেকে মুছে দিন।

## 19-5 এর `createUser`, প্রথম সহজ রূপ

<details>
<summary>19-5 এর মাঝে <code>src/modules/user/user.service.ts</code></summary>

```ts
import type { NewUser } from "../../db/schema/users"
import * as userRepository from "./user.repository"

export const getAllUsers = () => {
	return userRepository.findAll()
}

export const getUserById = (id: number) => {
	return userRepository.findById(id)
}

export const createUser = async (payload: NewUser) => {
	return userRepository.create(payload)
}
```

</details>

## আগের ও পরের ধাপ

- শুরু: [L2B8-taskflow-module-18-finished](https://github.com/Apollo-Level2-Web-Dev/L2B8-taskflow-module-18-finished) (Module 18 এর শেষ)
- পরে: Module 19 Part 2 (ভিডিও 19-7 থেকে 19-12): update, delete, Zod validation আর error handling

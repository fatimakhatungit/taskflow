import { eq } from "drizzle-orm";
import { db } from "./db/index";
import { usersTable } from "./db/schema/users";

const main = async () => {
    const [created] = await db

.insert(usersTable)
.values({ name: "sara", age: 24, email: "sara@gmail.com"})
.returning()
console.log("Created:", created)

await db.$client.end()

}
main()